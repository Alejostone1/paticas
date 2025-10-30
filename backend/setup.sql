USE patassinbarreras;

-- ============================================
-- MÓDULO DE USUARIOS Y AUTENTICACIÓN
-- ============================================
CREATE TABLE usuarios (
  id_usuario VARCHAR(10) NOT NULL,
  primer_nombre VARCHAR(30) NOT NULL,
  segundo_nombre VARCHAR(30) DEFAULT NULL,
  primer_apellido VARCHAR(30) NOT NULL,
  segundo_apellido VARCHAR(30) DEFAULT NULL,
  correo_electronico VARCHAR(150) NOT NULL UNIQUE,
  contrasena VARCHAR(250) NOT NULL,
  telefono VARCHAR(15) NOT NULL,
  direccion VARCHAR(200) DEFAULT NULL,
  rol ENUM('administrador','cliente','veterinario') NOT NULL,
  estado ENUM('activo','inactivo','suspendido') DEFAULT 'activo',
  foto VARCHAR(100) DEFAULT 'foto.png',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_usuario),
  INDEX idx_usuario_nombre (primer_nombre, primer_apellido)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Usuarios del sistema: administradores, clientes y veterinarios';

-- ============================================
-- TABLAS ESPECÍFICAS POR ROL (1:1 con usuarios cuando aplica)
-- ============================================

CREATE TABLE clientes (
  id_cliente VARCHAR(10) NOT NULL,
  n_mascotas INT DEFAULT 0,
  veterinario_preferido VARCHAR(10) DEFAULT NULL, -- referencia a usuarios (veterinario)
  PRIMARY KEY (id_cliente),
  CONSTRAINT fk_cliente_usuario
    FOREIGN KEY (id_cliente) REFERENCES usuarios(id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_cliente_veterinario
    FOREIGN KEY (veterinario_preferido) REFERENCES usuarios(id_usuario)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Datos específicos de clientes';

CREATE TABLE veterinarios (
  id_veterinario VARCHAR(10) NOT NULL,
  descripcion_perfil VARCHAR(2000) DEFAULT NULL,
  promedio_calificaciones FLOAT DEFAULT NULL,
  PRIMARY KEY (id_veterinario),
  CONSTRAINT fk_veterinario_usuario
    FOREIGN KEY (id_veterinario) REFERENCES usuarios(id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Datos profesionales de los veterinarios';

CREATE TABLE administradores (
  id_admin VARCHAR(10) NOT NULL,
  area_asignada VARCHAR(100) DEFAULT NULL,
  PRIMARY KEY (id_admin),
  CONSTRAINT fk_admin_usuario
    FOREIGN KEY (id_admin) REFERENCES usuarios(id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Información adicional de administradores (opcional)';

-- ============================================
-- MÓDULO DE CATÁLOGOS
-- ============================================
CREATE TABLE especies (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(30) NOT NULL,
  tipo_cubierta VARCHAR(30) NOT NULL,
  longevidad VARCHAR(20) NOT NULL,
  origen_geografico VARCHAR(50) NOT NULL,
  habitat VARCHAR(30) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_especie_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Catálogo de especies animales';

CREATE TABLE razas (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL,
  tamano VARCHAR(20) NOT NULL,
  tipo_pelo VARCHAR(20) NOT NULL,
  especie_id MEDIUMINT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_raza_especie (nombre, especie_id),
  INDEX idx_raza_especie (especie_id),
  CONSTRAINT fk_raza_especie
    FOREIGN KEY (especie_id) REFERENCES especies (id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Catálogo de razas por especie';

CREATE TABLE especializaciones (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_especializacion (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Especialidades médicas veterinarias';

CREATE TABLE servicios (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  duracion_minutos INT NOT NULL,
  precio_base FLOAT NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_servicio (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Servicios veterinarios disponibles';

CREATE TABLE estados_cita (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  estado ENUM('Pendiente','Completada','Cancelada') NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Estados posibles de una cita';

-- ============================================
-- MÓDULO DE MASCOTAS
-- ============================================
CREATE TABLE mascotas (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL,
  sexo ENUM('Macho','Hembra') NOT NULL,
  peso FLOAT DEFAULT NULL,
  edad VARCHAR(10) DEFAULT NULL,
  foto VARCHAR(100) DEFAULT 'foto.png',
  cliente_id VARCHAR(10) NOT NULL,         -- referencia a clientes.id_cliente
  veterinario_asignado VARCHAR(10) DEFAULT NULL, -- referencia a usuarios.id_usuario (veterinario)
  raza_id MEDIUMINT UNSIGNED NOT NULL,
  especie_id MEDIUMINT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  INDEX idx_mascota_cliente (cliente_id),
  INDEX idx_mascota_veterinario (veterinario_asignado),
  INDEX idx_mascota_nombre (nombre),
  CONSTRAINT fk_mascota_cliente
    FOREIGN KEY (cliente_id) REFERENCES clientes (id_cliente)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_mascota_veterinario
    FOREIGN KEY (veterinario_asignado) REFERENCES usuarios (id_usuario)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_mascota_raza
    FOREIGN KEY (raza_id) REFERENCES razas (id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_mascota_especie
    FOREIGN KEY (especie_id) REFERENCES especies (id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Registro de mascotas y sus datos básicos';

-- ============================================
-- MÓDULO DE AGENDA Y CITAS
-- ============================================
CREATE TABLE horarios_veterinarios (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  dia_semana ENUM('Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo') NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  veterinario_id VARCHAR(10) NOT NULL, -- referencia a usuarios.id_usuario
  PRIMARY KEY (id),
  INDEX idx_horario_vet_dia (veterinario_id, dia_semana),
  CONSTRAINT fk_horario_veterinario
    FOREIGN KEY (veterinario_id) REFERENCES usuarios (id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Horarios de disponibilidad de veterinarios';

CREATE TABLE citas (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  cliente_id VARCHAR(10) NOT NULL,         -- referencia a clientes.id_cliente
  mascota_id MEDIUMINT UNSIGNED NOT NULL,
  veterinario_id VARCHAR(10) NOT NULL,     -- referencia a usuarios.id_usuario
  servicio_id MEDIUMINT UNSIGNED NOT NULL,
  estado_id MEDIUMINT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  INDEX idx_cita_fecha (fecha, veterinario_id),
  INDEX idx_cita_cliente (cliente_id),
  INDEX idx_cita_mascota (mascota_id),
  CONSTRAINT fk_cita_cliente
    FOREIGN KEY (cliente_id) REFERENCES clientes (id_cliente)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_cita_mascota
    FOREIGN KEY (mascota_id) REFERENCES mascotas (id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_cita_veterinario
    FOREIGN KEY (veterinario_id) REFERENCES usuarios (id_usuario)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_cita_servicio
    FOREIGN KEY (servicio_id) REFERENCES servicios (id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_cita_estado
    FOREIGN KEY (estado_id) REFERENCES estados_cita (id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Citas agendadas entre clientes y veterinarios';

CREATE TABLE facturas (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  cita_id MEDIUMINT UNSIGNED NOT NULL,
  modalidad ENUM('Presencial') NOT NULL DEFAULT 'Presencial',
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  iva_porcentaje INT NOT NULL DEFAULT 19,
  total FLOAT NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_factura_cita (cita_id),
  CONSTRAINT fk_factura_cita
    FOREIGN KEY (cita_id) REFERENCES citas (id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Resumen de facturación de citas completadas';

-- ============================================
-- MÓDULO DE CALIFICACIONES
-- ============================================
CREATE TABLE calificaciones (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  puntaje INT NOT NULL,
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  veterinario_id VARCHAR(10) NOT NULL,  -- referencia a usuarios.id_usuario
  cliente_id VARCHAR(10) NOT NULL,      -- referencia a clientes.id_cliente
  servicio_id MEDIUMINT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  INDEX idx_calif_veterinario (veterinario_id),
  INDEX idx_calif_fecha (fecha_creacion),
  CONSTRAINT fk_calif_veterinario
    FOREIGN KEY (veterinario_id) REFERENCES usuarios (id_usuario)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_calif_cliente
    FOREIGN KEY (cliente_id) REFERENCES clientes (id_cliente)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_calif_servicio
    FOREIGN KEY (servicio_id) REFERENCES servicios (id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_puntaje CHECK (puntaje BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Calificaciones de clientes a veterinarios';

-- ============================================
-- MÓDULO DE RELACIONES (TABLAS PIVOTE)
-- ============================================
CREATE TABLE veterinario_especializacion (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  veterinario_id VARCHAR(10) NOT NULL,    -- referencia a usuarios.id_usuario
  especializacion_id MEDIUMINT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_vet_espec (veterinario_id, especializacion_id),
  CONSTRAINT fk_ve_veterinario
    FOREIGN KEY (veterinario_id) REFERENCES usuarios (id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_ve_especializacion
    FOREIGN KEY (especializacion_id) REFERENCES especializaciones (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Especialidades médicas de cada veterinario';

CREATE TABLE veterinario_servicio (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  veterinario_id VARCHAR(10) NOT NULL,    -- referencia a usuarios.id_usuario
  servicio_id MEDIUMINT UNSIGNED NOT NULL,
  precio_personalizado FLOAT DEFAULT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_vet_serv (veterinario_id, servicio_id),
  CONSTRAINT fk_vs_veterinario
    FOREIGN KEY (veterinario_id) REFERENCES usuarios (id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_vs_servicio
    FOREIGN KEY (servicio_id) REFERENCES servicios (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Servicios que ofrece cada veterinario con precios opcionales';

CREATE TABLE historial_servicios (
  id MEDIUMINT UNSIGNED NOT NULL AUTO_INCREMENT,
  cliente_id VARCHAR(10) NOT NULL,       -- referencia a clientes.id_cliente
  servicio_id MEDIUMINT UNSIGNED NOT NULL,
  mascota_id MEDIUMINT UNSIGNED NOT NULL,
  fecha TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_historial_cliente (cliente_id),
  INDEX idx_historial_mascota (mascota_id),
  CONSTRAINT fk_hs_cliente
    FOREIGN KEY (cliente_id) REFERENCES clientes (id_cliente)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_hs_servicio
    FOREIGN KEY (servicio_id) REFERENCES servicios (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_hs_mascota
    FOREIGN KEY (mascota_id) REFERENCES mascotas (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Historial de servicios solicitados por cliente y mascota';

-- ============================================
-- MÓDULO DE AUDITORÍA
-- ============================================
CREATE TABLE auditoria (
  id MEDIUMINT NOT NULL AUTO_INCREMENT,
  tipo_operacion ENUM('INSERT','UPDATE','DELETE') NOT NULL,
  fecha_hora TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  usuario VARCHAR(15) NOT NULL,
  tabla VARCHAR(50) NOT NULL,
  campo VARCHAR(50) NOT NULL,
  valor_anterior VARCHAR(200) DEFAULT NULL,
  valor_nuevo VARCHAR(200) DEFAULT NULL,
  PRIMARY KEY (id),
  INDEX idx_auditoria_tabla (tabla),
  INDEX idx_auditoria_fecha (fecha_hora),
  INDEX idx_auditoria_usuario (usuario)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
COMMENT='Registro de cambios en la base de datos';

-- Insertar estado inicial para citas
INSERT INTO estados_cita (estado) VALUES ('Pendiente'), ('Completada'), ('Cancelada');
