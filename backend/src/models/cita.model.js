const { getConnection } = require('../config/db');

class Cita {
  static async crear(nuevaCita) {
    const connection = await getConnection();
    try {
      const { mascota_id, veterinario_id, servicio_id, fecha, hora_inicio, cliente_id } = nuevaCita;

      // Get service duration
      const [servicio] = await connection.execute('SELECT duracion_minutos FROM servicios WHERE id = ?', [servicio_id]);
      const duracion = servicio[0].duracion_minutos;

      // Calculate hora_fin
      const horaInicioDate = new Date(`1970-01-01T${hora_inicio}`);
      const horaFinDate = new Date(horaInicioDate.getTime() + duracion * 60000);
      const hora_fin = horaFinDate.toTimeString().slice(0, 8);

      const query = `
        INSERT INTO citas (mascota_id, veterinario_id, servicio_id, fecha, hora_inicio, hora_fin, cliente_id, estado_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;
      // estado_id 1 is 'Pendiente'
      const [result] = await connection.execute(query, [mascota_id, veterinario_id, servicio_id, fecha, hora_inicio, hora_fin, cliente_id, 1]);
      return result.insertId;
    } catch (error) {
      console.error('Error al crear cita:', error);
      throw error;
    } finally {
      if (connection) {
        connection.release();
      }
    }
  }

  static async obtenerPorCliente(cliente_id) {
    const connection = await getConnection();
    try {
      const query = `
        SELECT 
          c.id,
          c.fecha,
          c.hora_inicio,
          ec.estado,
          m.id as mascota_id,
          m.nombre as mascota_nombre,
          s.id as servicio_id,
          s.nombre as servicio_nombre,
          v.id_usuario as veterinario_id,
          v.primer_nombre as veterinario_primer_nombre,
          v.primer_apellido as veterinario_primer_apellido
        FROM citas c
        JOIN mascotas m ON c.mascota_id = m.id
        JOIN servicios s ON c.servicio_id = s.id
        JOIN usuarios v ON c.veterinario_id = v.id_usuario
        JOIN estados_cita ec ON c.estado_id = ec.id
        WHERE m.cliente_id = ?
        ORDER BY c.fecha, c.hora_inicio;
      `;
      const [rows] = await connection.execute(query, [cliente_id]);
      
      const citas = rows.map(row => ({
        id: row.id,
        fecha: row.fecha,
        hora_inicio: row.hora_inicio,
        estado: row.estado,
        mascota: {
          id: row.mascota_id,
          nombre: row.mascota_nombre
        },
        servicio: {
          id: row.servicio_id,
          nombre: row.servicio_nombre
        },
        veterinario: {
          id: row.veterinario_id,
          primer_nombre: row.veterinario_primer_nombre,
          primer_apellido: row.veterinario_primer_apellido
        }
      }));
      
      return citas;
    } catch (error) {
      console.error('Error al obtener citas por cliente:', error);
      throw error;
    } finally {
      if (connection) {
        connection.release();
      }
    }
  }

  static async obtenerPorVeterinario(veterinario_id) {
    const connection = await getConnection();
    try {
      const query = `
        SELECT 
          c.id,
          c.fecha,
          c.hora_inicio,
          ec.estado,
          m.id as mascota_id,
          m.nombre as mascota_nombre,
          s.id as servicio_id,
          s.nombre as servicio_nombre,
          cl.id_usuario as cliente_id,
          cl.primer_nombre as cliente_primer_nombre,
          cl.primer_apellido as cliente_primer_apellido
        FROM citas c
        JOIN mascotas m ON c.mascota_id = m.id
        JOIN servicios s ON c.servicio_id = s.id
        JOIN usuarios cl ON m.cliente_id = cl.id_usuario
        JOIN estados_cita ec ON c.estado_id = ec.id
        WHERE c.veterinario_id = ?
        ORDER BY c.fecha, c.hora_inicio;
      `;
      const [rows] = await connection.execute(query, [veterinario_id]);

      const citas = rows.map(row => ({
        id: row.id,
        fecha: row.fecha,
        hora_inicio: row.hora_inicio,
        estado: row.estado,
        mascota: {
          id: row.mascota_id,
          nombre: row.mascota_nombre
        },
        servicio: {
          id: row.servicio_id,
          nombre: row.servicio_nombre
        },
        cliente: {
          id: row.cliente_id,
          primer_nombre: row.cliente_primer_nombre,
          primer_apellido: row.cliente_primer_apellido
        }
      }));

      return citas;
    } catch (error) {
      console.error('Error al obtener citas por veterinario:', error);
      throw error;
    } finally {
      if (connection) {
        connection.release();
      }
    }
  }
  static async obtenerPorVeterinarioYFecha(veterinario_id, fecha) {
    const connection = await getConnection();
    try {
      const query = 'SELECT hora_inicio, hora_fin FROM citas WHERE veterinario_id = ? AND fecha = ?';
      const [rows] = await connection.execute(query, [veterinario_id, fecha]);
      return rows;
    } catch (error) {
      console.error('Error al obtener citas por veterinario y fecha:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = Cita;
