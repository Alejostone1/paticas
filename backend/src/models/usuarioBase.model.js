const { getConnection } = require('../config/db');

// Modelo para la tabla 'usuarios'
class UsuarioBase {
  // Crear un nuevo usuario
  static async crearUsuario(datosUsuario) {
    const connection = await getConnection();
    try {
      const query = `
        INSERT INTO usuarios (
          id_usuario, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido,
          correo_electronico, contrasena, telefono, direccion, rol, estado, foto
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const valores = [
        datosUsuario.id_usuario,
        datosUsuario.primer_nombre,
        datosUsuario.segundo_nombre || null,
        datosUsuario.primer_apellido,
        datosUsuario.segundo_apellido || null,
        datosUsuario.correo_electronico,
        datosUsuario.contrasena,
        datosUsuario.telefono,
        datosUsuario.direccion || null,
        datosUsuario.rol,
        datosUsuario.estado || 'activo',
        datosUsuario.foto || 'foto.png'
      ];
      const [result] = await connection.execute(query, valores);
      return result.insertId;
    } catch (error) {
      console.error('Error al crear usuario:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener usuario por correo electrónico
  static async obtenerPorCorreo(correo) {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM usuarios WHERE correo_electronico = ?';
      const [rows] = await connection.execute(query, [correo]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error al obtener usuario por correo:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener usuario por ID
  static async obtenerPorId(id) {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM usuarios WHERE id_usuario = ?';
      const [rows] = await connection.execute(query, [id]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error al obtener usuario por ID:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Verificar si la tabla usuarios está vacía
  static async tablaVacia() {
    const connection = await getConnection();
    try {
      const query = 'SELECT COUNT(*) as count FROM usuarios';
      const [rows] = await connection.execute(query);
      return rows[0].count === 0;
    } catch (error) {
      console.error('Error al verificar si tabla está vacía:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Actualizar usuario
  static async actualizarUsuario(id, datosActualizados) {
    const connection = await getConnection();
    try {
      const campos = [];
      const valores = [];
      Object.keys(datosActualizados).forEach(key => {
        campos.push(`${key} = ?`);
        valores.push(datosActualizados[key]);
      });
      valores.push(id);
      const query = `UPDATE usuarios SET ${campos.join(', ')} WHERE id_usuario = ?`;
      const [result] = await connection.execute(query, valores);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Eliminar usuario
  static async eliminarUsuario(id) {
    const connection = await getConnection();
    try {
      const query = 'DELETE FROM usuarios WHERE id_usuario = ?';
      const [result] = await connection.execute(query, [id]);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al eliminar usuario:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = UsuarioBase;
