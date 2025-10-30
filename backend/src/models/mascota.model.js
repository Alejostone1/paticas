const { getConnection } = require('../config/db');

class Mascota {
  // Obtener mascotas por cliente
  static async obtenerMascotasPorCliente(id_cliente) {
    const connection = await getConnection();
    try {
      const query = `
        SELECT m.*, r.nombre as raza, e.nombre as especie
        FROM mascotas m
        LEFT JOIN razas r ON m.raza_id = r.id
        LEFT JOIN especies e ON m.especie_id = e.id
        WHERE m.cliente_id = ?
        ORDER BY m.nombre
      `;
      const [rows] = await connection.execute(query, [id_cliente]);
      return rows;
    } catch (error) {
      console.error('Error al obtener mascotas por cliente:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener mascota por ID
  static async obtenerPorId(id) {
    const connection = await getConnection();
    try {
      const query = `
        SELECT m.*, r.nombre as raza, e.nombre as especie
        FROM mascotas m
        LEFT JOIN razas r ON m.raza_id = r.id
        LEFT JOIN especies e ON m.especie_id = e.id
        WHERE m.id = ?
      `;
      const [rows] = await connection.execute(query, [id]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error al obtener mascota por ID:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Crear nueva mascota
  static async crear(datosMascota) {
    const connection = await getConnection();
    try {
      const query = `
        INSERT INTO mascotas (nombre, sexo, peso, edad, foto, cliente_id, veterinario_asignado, raza_id, especie_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const valores = [
        datosMascota.nombre,
        datosMascota.sexo,
        datosMascota.peso || null,
        datosMascota.edad || null,
        datosMascota.foto || 'foto.png',
        datosMascota.cliente_id,
        datosMascota.veterinario_asignado || null,
        datosMascota.raza_id,
        datosMascota.especie_id
      ];
      const [result] = await connection.execute(query, valores);
      return result.insertId;
    } catch (error) {
      console.error('Error al crear mascota:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Actualizar mascota
  static async actualizar(id, datosActualizados) {
    const connection = await getConnection();
    try {
      const campos = [];
      const valores = [];
      Object.keys(datosActualizados).forEach(key => {
        if (datosActualizados[key] !== undefined) {
          campos.push(`${key} = ?`);
          valores.push(datosActualizados[key]);
        }
      });
      valores.push(id);
      const query = `UPDATE mascotas SET ${campos.join(', ')} WHERE id = ?`;
      const [result] = await connection.execute(query, valores);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al actualizar mascota:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Eliminar mascota
  static async eliminar(id) {
    const connection = await getConnection();
    try {
      const query = 'DELETE FROM mascotas WHERE id = ?';
      const [result] = await connection.execute(query, [id]);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al eliminar mascota:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener todas las especies
  static async obtenerEspecies() {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM especies ORDER BY nombre';
      const [rows] = await connection.execute(query);
      return rows;
    } catch (error) {
      console.error('Error al obtener especies:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener razas por especie
  static async obtenerRazasPorEspecie(especie_id) {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM razas WHERE especie_id = ? ORDER BY nombre';
      const [rows] = await connection.execute(query, [especie_id]);
      return rows;
    } catch (error) {
      console.error('Error al obtener razas por especie:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener todas las mascotas (para veterinarios)
  static async obtenerTodasLasMascotas() {
    const connection = await getConnection();
    try {
      const query = `
        SELECT m.*, r.nombre as raza, e.nombre as especie,
               CONCAT(u.primer_nombre, ' ', u.primer_apellido) as nombre_cliente
        FROM mascotas m
        LEFT JOIN razas r ON m.raza_id = r.id
        LEFT JOIN especies e ON m.especie_id = e.id
        LEFT JOIN usuarios u ON m.cliente_id = u.id_usuario
        ORDER BY m.nombre
      `;
      const [rows] = await connection.execute(query);
      return rows;
    } catch (error) {
      console.error('Error al obtener todas las mascotas:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
  static async verificarPertenencia(mascota_id, cliente_id) {
    const connection = await getConnection();
    try {
      const query = 'SELECT COUNT(*) as count FROM mascotas WHERE id = ? AND cliente_id = ?';
      const [rows] = await connection.execute(query, [mascota_id, cliente_id]);
      return rows[0].count > 0;
    } catch (error) {
      console.error('Error al verificar pertenencia de mascota:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = Mascota;
