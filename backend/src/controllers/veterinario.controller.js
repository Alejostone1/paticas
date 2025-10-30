const Veterinario = require('../models/veterinario.model');
const UsuarioBase = require('../models/usuarioBase.model');
const Cita = require('../models/cita.model');
const { getDayOfWeek } = require('../utils/date');
const logger = require('../config/logger');

// Obtener todos los veterinarios
const obtenerVeterinarios = async (req, res) => {
  try {
    const connection = await require('../config/db').getConnection();
    const [rows] = await connection.execute(`
      SELECT v.*, u.primer_nombre, u.primer_apellido, u.correo_electronico, u.telefono, u.direccion
      FROM veterinarios v
      JOIN usuarios u ON v.id_veterinario = u.id_usuario
      WHERE u.estado = 'activo'
    `);
    connection.release();

    res.status(200).json({
      exito: true,
      veterinarios: rows
    });
  } catch (error) {
    console.error('Error al obtener veterinarios:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener veterinarios.'
    });
  }
};

// Obtener veterinario por ID
const obtenerVeterinarioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await require('../config/db').getConnection();
    const [rows] = await connection.execute(`
      SELECT v.*, u.primer_nombre, u.primer_apellido, u.correo_electronico, u.telefono, u.direccion
      FROM veterinarios v
      JOIN usuarios u ON v.id_veterinario = u.id_usuario
      WHERE v.id_veterinario = ? AND u.estado = 'activo'
    `, [id]);
    connection.release();

    if (rows.length === 0) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Veterinario no encontrado.'
      });
    }

    res.status(200).json({
      exito: true,
      veterinario: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener veterinario:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener veterinario.'
    });
  }
};

// Actualizar perfil de veterinario
const actualizarVeterinario = async (req, res) => {
  try {
    const { id } = req.params;
    const { descripcion_perfil } = req.body;

    // Verificar que el veterinario existe y pertenece al usuario autenticado
    if (id !== req.usuario.id) {
      return res.status(403).json({
        exito: false,
        mensaje: 'No autorizado para actualizar este perfil.'
      });
    }

    await Veterinario.actualizarVeterinario(id, { descripcion_perfil });

    res.status(200).json({
      exito: true,
      mensaje: 'Perfil actualizado exitosamente.'
    });
  } catch (error) {
    console.error('Error al actualizar veterinario:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al actualizar veterinario.'
    });
  }
};

const getHorariosDisponibles = async (req, res) => {
  try {
    const { id } = req.params; // veterinario_id
    const { fecha } = req.query; // fecha in YYYY-MM-DD format

    if (!fecha) {
      return res.status(400).json({
        exito: false,
        mensaje: 'La fecha es requerida.'
      });
    }

    const dia_semana = getDayOfWeek(fecha);

    // Get vet's schedule for the day
    const horariosVet = await Veterinario.getHorarios(id, dia_semana);
    if (horariosVet.length === 0) {
      return res.status(200).json({
        exito: true,
        mensaje: 'El veterinario no tiene horario definido para este día.',
        horariosDisponibles: []
      });
    }

    const citasDelDia = await Cita.obtenerPorVeterinarioYFecha(id, fecha);

    const slotsDisponibles = [];
    const intervalMinutes = 30; // Assuming 30-minute slots

    horariosVet.forEach(horario => {
      let currentSlot = new Date(`${fecha}T${horario.hora_inicio}`);
      const endOfDay = new Date(`${fecha}T${horario.hora_fin}`);

      while (currentSlot.getTime() < endOfDay.getTime()) {
        const slotEnd = new Date(currentSlot.getTime() + intervalMinutes * 60000);

        // Check if this slot is booked
        const isBooked = citasDelDia.some(cita => {
          const citaInicio = new Date(`${fecha}T${cita.hora_inicio}`);
          const citaFin = new Date(`${fecha}T${cita.hora_fin}`);

          // Check for overlap
          return (currentSlot.getTime() < citaFin.getTime() && slotEnd.getTime() > citaInicio.getTime());
        });

        if (!isBooked) {
          slotsDisponibles.push(currentSlot.toTimeString().slice(0, 5));
        }

        currentSlot = slotEnd;
      }
    });

    res.status(200).json({
      exito: true,
      mensaje: 'Horarios disponibles obtenidos exitosamente.',
      horariosDisponibles: slotsDisponibles
    });

  } catch (error) {
    logger.error('Error al obtener horarios disponibles: %o', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor al obtener horarios disponibles.'
    });
  }
};

module.exports = {
  obtenerVeterinarios,
  obtenerVeterinarioPorId,
  actualizarVeterinario,
  getHorariosDisponibles
};

