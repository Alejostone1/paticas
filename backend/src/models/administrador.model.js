const { getConnection } = require('../config/db');

// Modelo para la tabla 'administradores'
class Administrador {
  // Crear un nuevo administrador
  static async crearAdministrador(datosAdministrador) {
    const connection = await getConnection();
    try {
      let query;
      let valores;

      if (datosAdministrador.area_asignada) {
        query = 'INSERT INTO administradores (id_admin, area_asignada) VALUES (?, ?)';
        valores = [datosAdministrador.id_admin, datosAdministrador.area_asignada];
      } else {
        query = 'INSERT INTO administradores (id_admin) VALUES (?)';
        valores = [datosAdministrador.id_admin];
      }
      const [result] = await connection.execute(query, valores);
      return result.insertId;
    } catch (error) {
      console.error('Error al crear administrador:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener administrador por ID
  static async obtenerPorId(id) {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM administradores WHERE id_admin = ?';
      const [rows] = await connection.execute(query, [id]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error al obtener administrador por ID:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Actualizar administrador
  static async actualizarAdministrador(id, datosActualizados) {
    const connection = await getConnection();
    try {
      const campos = [];
      const valores = [];
      Object.keys(datosActualizados).forEach(key => {
        campos.push(`${key} = ?`);
        valores.push(datosActualizados[key]);
      });
      valores.push(id);
      const query = `UPDATE administradores SET ${campos.join(', ')} WHERE id_admin = ?`;
      const [result] = await connection.execute(query, valores);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al actualizar administrador:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Eliminar administrador
  static async eliminarAdministrador(id) {
    const connection = await getConnection();
    try {
      const query = 'DELETE FROM administradores WHERE id_admin = ?';
      const [result] = await connection.execute(query, [id]);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al eliminar administrador:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = Administrador;
