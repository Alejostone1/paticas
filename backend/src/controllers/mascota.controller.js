const Mascota = require('../models/mascota.model');

// Crear una nueva mascota
const crearMascota = async (req, res) => {
  try {
    const { nombre, sexo, peso, edad, foto, veterinario_asignado, raza_id, especie_id } = req.body;
    const cliente_id = req.usuario.id; // ID del cliente autenticado

    const id_mascota = await Mascota.crear({
      nombre,
      sexo,
      peso,
      edad,
      foto,
      cliente_id,
      veterinario_asignado,
      raza_id,
      especie_id
    });

    // Actualizar contador de mascotas del cliente
    const connection = await require('../config/db').getConnection();
    await connection.execute('UPDATE clientes SET n_mascotas = n_mascotas + 1 WHERE id_cliente = ?', [cliente_id]);
    connection.release();

    res.status(201).json({
      exito: true,
      mensaje: 'Mascota creada exitosamente.',
      id_mascota
    });
  } catch (error) {
    console.error('Error al crear mascota:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al crear mascota.'
    });
  }
};

// Obtener mascotas por cliente
const obtenerMascotasPorCliente = async (req, res) => {
  try {
    const cliente_id = req.usuario.id;
    const mascotas = await Mascota.obtenerMascotasPorCliente(cliente_id);

    res.status(200).json({
      exito: true,
      mensaje: 'Mascotas obtenidas exitosamente.',
      mascotas
    });
  } catch (error) {
    console.error('Error al obtener mascotas:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener mascotas.'
    });
  }
};

// Obtener todas las mascotas (para veterinarios)
const obtenerTodasLasMascotas = async (req, res) => {
  try {
    const mascotas = await Mascota.obtenerTodasLasMascotas();

    res.status(200).json({
      exito: true,
      mensaje: 'Mascotas obtenidas exitosamente.',
      mascotas
    });
  } catch (error) {
    console.error('Error al obtener mascotas:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener mascotas.'
    });
  }
};

// Obtener mascota por ID
const obtenerMascotaPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const mascota = await Mascota.obtenerPorId(id);

    if (!mascota) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Mascota no encontrada.'
      });
    }

    // Verificar que la mascota pertenece al cliente autenticado
    if (mascota.cliente_id !== req.usuario.id) {
      return res.status(403).json({
        exito: false,
        mensaje: 'No autorizado para acceder a esta mascota.'
      });
    }

    res.status(200).json({
      exito: true,
      mascota
    });
  } catch (error) {
    console.error('Error al obtener mascota:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener mascota.'
    });
  }
};

// Actualizar mascota
const actualizarMascota = async (req, res) => {
  try {
    const { id } = req.params;
    const datosActualizados = req.body;
    const cliente_id = req.usuario.id;

    // Verificar que la mascota existe y pertenece al cliente
    const mascotaExistente = await Mascota.obtenerPorId(id);
    if (!mascotaExistente || mascotaExistente.cliente_id !== cliente_id) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Mascota no encontrada o no autorizada.'
      });
    }

    const actualizado = await Mascota.actualizar(id, datosActualizados);

    if (!actualizado) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Mascota no encontrada o no autorizada.'
      });
    }

    res.status(200).json({
      exito: true,
      mensaje: 'Mascota actualizada exitosamente.'
    });
  } catch (error) {
    console.error('Error al actualizar mascota:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al actualizar mascota.'
    });
  }
};

// Eliminar mascota
const eliminarMascota = async (req, res) => {
  try {
    const { id } = req.params;
    const cliente_id = req.usuario.id;

    // Verificar que la mascota existe y pertenece al cliente
    const mascotaExistente = await Mascota.obtenerPorId(id);
    if (!mascotaExistente || mascotaExistente.cliente_id !== cliente_id) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Mascota no encontrada o no autorizada.'
      });
    }

    const eliminado = await Mascota.eliminar(id);

    if (eliminado) {
      // Actualizar contador de mascotas del cliente
      const connection = await require('../config/db').getConnection();
      await connection.execute('UPDATE clientes SET n_mascotas = n_mascotas - 1 WHERE id_cliente = ?', [cliente_id]);
      connection.release();
    }

    res.status(200).json({
      exito: true,
      mensaje: 'Mascota eliminada exitosamente.'
    });
  } catch (error) {
    console.error('Error al eliminar mascota:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al eliminar mascota.'
    });
  }
};

// Obtener todas las especies
const obtenerEspecies = async (req, res) => {
  try {
    const especies = await Mascota.obtenerEspecies();
    res.status(200).json({
      exito: true,
      especies
    });
  } catch (error) {
    console.error('Error al obtener especies:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener especies.'
    });
  }
};

// Obtener razas por especie
const obtenerRazasPorEspecie = async (req, res) => {
  try {
    const { especie_id } = req.params;
    const razas = await Mascota.obtenerRazasPorEspecie(especie_id);
    res.status(200).json({
      exito: true,
      razas
    });
  } catch (error) {
    console.error('Error al obtener razas:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener razas.'
    });
  }
};

module.exports = {
  crearMascota,
  obtenerMascotasPorCliente,
  obtenerTodasLasMascotas,
  obtenerMascotaPorId,
  actualizarMascota,
  eliminarMascota,
  obtenerEspecies,
  obtenerRazasPorEspecie
};
