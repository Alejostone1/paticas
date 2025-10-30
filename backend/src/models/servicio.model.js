const { getConnection } = require('../config/db');

class Servicio {
  static async obtenerPorId(id) {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM servicios WHERE id = ?';
      const [rows] = await connection.execute(query, [id]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error al obtener servicio por ID:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  static async obtenerTodos() {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM servicios ORDER BY nombre';
      const [rows] = await connection.execute(query);
      return rows;
    } catch (error) {
      console.error('Error al obtener todos los servicios:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = Servicio;