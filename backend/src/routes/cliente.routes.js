const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/cliente.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware.verificarAutenticacion);

// Rutas para clientes
router.get('/mascotas', roleMiddleware(['cliente']), clienteController.getMascotasByCliente);
router.get('/citas', roleMiddleware(['cliente']), clienteController.getCitasByCliente);

module.exports = router;
