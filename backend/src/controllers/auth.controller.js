const logger = require('../config/logger');
const UsuarioBase = require('../models/usuarioBase.model');
const Cliente = require('../models/cliente.model');
const Veterinario = require('../models/veterinario.model');
const Administrador = require('../models/administrador.model');
const { hashearContrasena, verificarContrasena } = require('../utils/password');
const { generarToken } = require('../utils/token');

// Función para generar ID único para usuario
const generarIdUsuario = () => {
  return 'USR' + Math.random().toString(36).substr(2, 7).toUpperCase();
};

// Controlador para registrar un usuario
const registrarUsuario = async (req, res) => {
  try {
    const {
      primer_nombre,
      segundo_nombre,
      primer_apellido,
      segundo_apellido,
      correo_electronico,
      contrasena,
      telefono,
      direccion,
      rol
    } = req.body;

    // Verificar si el correo ya existe
    const usuarioExistente = await UsuarioBase.obtenerPorCorreo(correo_electronico);
    if (usuarioExistente) {
      return res.status(400).json({
        exito: false,
        mensaje: 'El correo electrónico ya está registrado.'
      });
    }

    // Verificar si la tabla usuarios está vacía para asignar rol administrador
    const tablaVacia = await UsuarioBase.tablaVacia();
    const rolAsignado = tablaVacia ? 'administrador' : (rol || 'cliente');

    // Generar ID único
    const idUsuario = generarIdUsuario();

    // Hashear contraseña
    const contrasenaHasheada = await hashearContrasena(contrasena);

    // Crear usuario en la tabla usuarios
    const datosUsuario = {
      id_usuario: idUsuario,
      primer_nombre,
      segundo_nombre,
      primer_apellido,
      segundo_apellido,
      correo_electronico,
      contrasena: contrasenaHasheada,
      telefono,
      direccion,
      rol: rolAsignado,
      estado: 'activo',
      foto: 'foto.png'
    };

    await UsuarioBase.crearUsuario(datosUsuario);

    // Crear entrada en tabla específica según rol
    if (rolAsignado === 'cliente') {
      await Cliente.crearCliente({ id_cliente: idUsuario });
    } else if (rolAsignado === 'veterinario') {
      await Veterinario.crearVeterinario({ id_veterinario: idUsuario });
    } else if (rolAsignado === 'administrador') {
      await Administrador.crearAdministrador({ id_admin: idUsuario });
    }

    // Generar token
    const token = generarToken({
      id: idUsuario,
      correo: correo_electronico,
      rol: rolAsignado
    });

    res.status(201).json({
      exito: true,
      mensaje: 'Usuario registrado exitosamente.',
      token,
      usuario: {
        id: idUsuario,
        nombre: `${primer_nombre} ${primer_apellido}`,
        correo: correo_electronico,
        rol: rolAsignado
      }
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor.'
    });
  }
};

// Controlador para iniciar sesión
const iniciarSesion = async (req, res) => {
  try {
    const { correo_electronico, contrasena } = req.body;

    // Buscar usuario por correo
    const usuario = await UsuarioBase.obtenerPorCorreo(correo_electronico);
    if (!usuario) {
      return res.status(401).json({
        exito: false,
        mensaje: 'Credenciales inválidas.'
      });
    }

    // Verificar contraseña
    const contrasenaValida = await verificarContrasena(contrasena, usuario.contrasena);
    if (!contrasenaValida) {
      return res.status(401).json({
        exito: false,
        mensaje: 'Credenciales inválidas.'
      });
    }

    // Verificar estado del usuario
    if (usuario.estado !== 'activo') {
      return res.status(403).json({
        exito: false,
        mensaje: 'Cuenta inactiva o suspendida.'
      });
    }

    // Generar token
    const token = generarToken({
      id: usuario.id_usuario,
      correo: usuario.correo_electronico,
      rol: usuario.rol
    });

    res.json({
      exito: true,
      mensaje: 'Inicio de sesión exitoso.',
      token,
      usuario: {
        id: usuario.id_usuario,
        nombre: `${usuario.primer_nombre} ${usuario.primer_apellido}`,
        correo: usuario.correo_electronico,
        rol: usuario.rol
      }
    });
  } catch (error) {
    console.error('Error en inicio de sesión:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor.'
    });
  }
};

module.exports = {
  registrarUsuario,
  iniciarSesion
};
