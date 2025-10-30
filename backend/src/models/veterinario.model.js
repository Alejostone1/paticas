const { getConnection } = require('../config/db');

// Modelo para la tabla 'veterinarios'
class Veterinario {
  // Crear un nuevo veterinario
  static async crearVeterinario(datosVeterinario) {
    const connection = await getConnection();
    try {
      const query = 'INSERT INTO veterinarios (id_veterinario, descripcion_perfil, promedio_calificaciones) VALUES (?, ?, ?)';
      const valores = [
        datosVeterinario.id_veterinario,
        datosVeterinario.descripcion_perfil || null,
        datosVeterinario.promedio_calificaciones || null
      ];
      const [result] = await connection.execute(query, valores);
      return result.insertId;
    } catch (error) {
      console.error('Error al crear veterinario:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener veterinario por ID
  static async obtenerPorId(id) {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM veterinarios WHERE id_veterinario = ?';
      const [rows] = await connection.execute(query, [id]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error al obtener veterinario por ID:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Actualizar veterinario
  static async actualizarVeterinario(id, datosActualizados) {
    const connection = await getConnection();
    try {
      const campos = [];
      const valores = [];
      Object.keys(datosActualizados).forEach(key => {
        campos.push(`${key} = ?`);
        valores.push(datosActualizados[key]);
      });
      valores.push(id);
      const query = `UPDATE veterinarios SET ${campos.join(', ')} WHERE id_veterinario = ?`;
      const [result] = await connection.execute(query, valores);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al actualizar veterinario:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Eliminar veterinario
  static async eliminarVeterinario(id) {
    const connection = await getConnection();
    try {
      const query = 'DELETE FROM veterinarios WHERE id_veterinario = ?';
      const [result] = await connection.execute(query, [id]);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al eliminar veterinario:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
  static async getHorarios(id_veterinario, dia_semana) {
    const connection = await getConnection();
    try {
      const query = 'SELECT hora_inicio, hora_fin FROM horarios_veterinarios WHERE veterinario_id = ? AND dia_semana = ?';
      const [rows] = await connection.execute(query, [id_veterinario, dia_semana]);
      return rows;
    } catch (error) {
      console.error('Error al obtener horarios del veterinario:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = Veterinario;
