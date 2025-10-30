const express = require('express');
const router = express.Router();
const veterinarioController = require('../controllers/veterinario.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { verificarRol } = require('../middlewares/auth.middleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware.verificarAutenticacion);

// Rutas para veterinarios
router.get('/', verificarRol(['cliente', 'veterinario', 'administrador']), veterinarioController.obtenerVeterinarios);
router.get('/:id', verificarRol(['cliente', 'veterinario', 'administrador']), veterinarioController.obtenerVeterinarioPorId);
router.put('/:id', verificarRol(['veterinario']), veterinarioController.actualizarVeterinario);
router.get('/:id/horarios', verificarRol(['cliente', 'veterinario', 'administrador']), veterinarioController.getHorariosDisponibles);


module.exports = router;
