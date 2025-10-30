const Cita = require('../models/cita.model');
const Mascota = require('../models/mascota.model');
const Veterinario = require('../models/veterinario.model'); // To check if vet exists
const Servicio = require('../models/servicio.model'); // To get service duration
const { getDayOfWeek } = require('../utils/date');
const logger = require('../config/logger');

const createCita = async (req, res) => {
  try {
    const { mascota_id, veterinario_id, servicio_id, fecha, hora_inicio } = req.body;
    const cliente_id = req.usuario.id;

    // 1. Validate input data
    if (!mascota_id || !veterinario_id || !servicio_id || !fecha || !hora_inicio) {
      return res.status(400).json({
        exito: false,
        mensaje: 'Todos los campos son requeridos.'
      });
    }

    // 2. Check if mascota belongs to the client
    const isMascotaOwned = await Mascota.verificarPertenencia(mascota_id, cliente_id);
    if (!isMascotaOwned) {
      return res.status(403).json({
        exito: false,
        mensaje: 'La mascota seleccionada no pertenece a este cliente.'
      });
    }

    // 3. Check if veterinarian exists
    const veterinario = await Veterinario.obtenerPorId(veterinario_id);
    if (!veterinario) {
      return res.status(404).json({
        exito: false,
        mensaje: 'El veterinario seleccionado no existe.'
      });
    }

    // 4. Check if service exists and get its duration
    const servicio = await Servicio.obtenerPorId(servicio_id);
    if (!servicio) {
      return res.status(404).json({
        exito: false,
        mensaje: 'El servicio seleccionado no existe.'
      });
    }
    const duracion_minutos = servicio.duracion_minutos;

    // 5. Check for veterinarian availability
    const dia_semana = getDayOfWeek(fecha);
    const horariosVet = await Veterinario.getHorarios(veterinario_id, dia_semana);

    if (horariosVet.length === 0) {
      return res.status(400).json({
        exito: false,
        mensaje: 'El veterinario no tiene horario definido para este día.'
      });
    }

    const citasDelDia = await Cita.obtenerPorVeterinarioYFecha(veterinario_id, fecha);

    let isSlotAvailable = false;
    const requestedStartTime = new Date(`${fecha}T${hora_inicio}`);
    const requestedEndTime = new Date(requestedStartTime.getTime() + duracion_minutos * 60000);

    for (const horario of horariosVet) {
      const scheduleStartTime = new Date(`${fecha}T${horario.hora_inicio}`);
      const scheduleEndTime = new Date(`${fecha}T${horario.hora_fin}`);

      // Check if requested slot is within vet's schedule
      if (requestedStartTime >= scheduleStartTime && requestedEndTime <= scheduleEndTime) {
        // Check for overlap with existing appointments
        const hasOverlap = citasDelDia.some(cita => {
          const citaInicio = new Date(`${fecha}T${cita.hora_inicio}`);
          const citaFin = new Date(`${fecha}T${cita.hora_fin}`);

          return (requestedStartTime < citaFin && requestedEndTime > citaInicio);
        });

        if (!hasOverlap) {
          isSlotAvailable = true;
          break;
        }
      }
    }

    if (!isSlotAvailable) {
      return res.status(400).json({
        exito: false,
        mensaje: 'El horario seleccionado no está disponible.'
      });
    }

    const nuevaCita = {
      mascota_id,
      veterinario_id,
      servicio_id,
      fecha,
      hora_inicio,
      cliente_id,
    };

    const citaId = await Cita.crear(nuevaCita);

    res.status(201).json({
      exito: true,
      mensaje: 'Cita creada exitosamente.',
      citaId
    });
  } catch (error) {
    logger.error('Error al crear cita: %o', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al crear la cita.'
    });
  }
};

const getCitas = async (req, res) => {
  try {
    const usuario = req.usuario;
    let citas;

    if (usuario.rol === 'cliente') {
      citas = await Cita.obtenerPorCliente(usuario.id);
    } else if (usuario.rol === 'veterinario') {
      citas = await Cita.obtenerPorVeterinario(usuario.id);
    }

    res.status(200).json({
      exito: true,
      mensaje: 'Citas obtenidas exitosamente.',
      citas
    });
  } catch (error) {
    logger.error('Error al obtener citas: %o', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener las citas.'
    });
  }
};

module.exports = {
  createCita,
  getCitas
};
