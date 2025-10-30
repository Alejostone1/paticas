const express = require('express');
const router = express.Router();
const citaController = require('../controllers/cita.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware.verificarAutenticacion);

// Rutas para citas
router.post('/', roleMiddleware(['cliente']), citaController.createCita);
router.get('/', roleMiddleware(['cliente', 'veterinario']), citaController.getCitas);

module.exports = router;
