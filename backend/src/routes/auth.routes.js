const express = require('express');
const router = express.Router();
const { registrarUsuario, iniciarSesion } = require('../controllers/auth.controller');
const { validarRegistro, validarInicioSesion, manejarErroresValidacion } = require('../validations/auth.validation');

// Ruta para registrar un nuevo usuario
router.post('/registrar', validarRegistro, manejarErroresValidacion, registrarUsuario);

// Ruta para iniciar sesión
router.post('/iniciar-sesion', validarInicioSesion, manejarErroresValidacion, iniciarSesion);

module.exports = router;
