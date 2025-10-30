const logger = require('../config/logger');
const Mascota = require('../models/mascota.model');
const Cita = require('../models/cita.model');

const getMascotasByCliente = async (req, res) => {
  try {
    const id_cliente = req.usuario.id; // Corrected to req.usuario.id as set by middleware
    const mascotas = await Mascota.obtenerMascotasPorCliente(id_cliente);

    res.status(200).json({
      exito: true,
      mensaje: 'Mascotas obtenidas exitosamente.',
      mascotas
    });
  } catch (error) {
    logger.error('Error al obtener mascotas por cliente: %o', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener mascotas.'
    });
  }
};

const getCitasByCliente = async (req, res) => {
  try {
    const id_cliente = req.usuario.id;
    const citas = await Cita.obtenerPorCliente(id_cliente);

    res.status(200).json({
      exito: true,
      mensaje: 'Citas obtenidas exitosamente.',
      citas
    });
  } catch (error) {
    logger.error('Error al obtener citas por cliente: %o', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener citas.'
    });
  }
};

module.exports = {
  getMascotasByCliente,
  getCitasByCliente
};
