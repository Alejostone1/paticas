const { getConnection } = require('../config/db');

// Modelo para la tabla 'clientes'
class Cliente {
  // Crear un nuevo cliente
  static async crearCliente(datosCliente) {
    const connection = await getConnection();
    try {
      const query = 'INSERT INTO clientes (id_cliente, n_mascotas, veterinario_preferido) VALUES (?, ?, ?)';
      const valores = [
        datosCliente.id_cliente,
        datosCliente.n_mascotas || 0,
        datosCliente.veterinario_preferido || null
      ];
      const [result] = await connection.execute(query, valores);
      return result.insertId;
    } catch (error) {
      console.error('Error al crear cliente:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Obtener cliente por ID
  static async obtenerPorId(id) {
    const connection = await getConnection();
    try {
      const query = 'SELECT * FROM clientes WHERE id_cliente = ?';
      const [rows] = await connection.execute(query, [id]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error al obtener cliente por ID:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Actualizar cliente
  static async actualizarCliente(id, datosActualizados) {
    const connection = await getConnection();
    try {
      const campos = [];
      const valores = [];
      Object.keys(datosActualizados).forEach(key => {
        campos.push(`${key} = ?`);
        valores.push(datosActualizados[key]);
      });
      valores.push(id);
      const query = `UPDATE clientes SET ${campos.join(', ')} WHERE id_cliente = ?`;
      const [result] = await connection.execute(query, valores);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al actualizar cliente:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  // Eliminar cliente
  static async eliminarCliente(id) {
    const connection = await getConnection();
    try {
      const query = 'DELETE FROM clientes WHERE id_cliente = ?';
      const [result] = await connection.execute(query, [id]);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error al eliminar cliente:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = Cliente;
