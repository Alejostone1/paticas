const express = require('express');
const router = express.Router();
const mascotaController = require('../controllers/mascota.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { verificarRol } = require('../middlewares/auth.middleware');
const validateMiddleware = require('../middlewares/validate.middleware');
const { body } = require('express-validator');

// Todas las rutas requieren autenticación
router.use(authMiddleware.verificarAutenticacion);

// Rutas para mascotas (clientes y veterinarios)
router.get('/', verificarRol('cliente'), mascotaController.obtenerMascotasPorCliente);
router.get('/all', verificarRol('veterinario'), mascotaController.obtenerTodasLasMascotas);
router.get('/:id', verificarRol('cliente', 'veterinario'), mascotaController.obtenerMascotaPorId);
router.post('/', verificarRol('cliente'), [
  body('nombre').notEmpty().withMessage('El nombre es requerido'),
  body('sexo').isIn(['Macho', 'Hembra']).withMessage('El sexo debe ser Macho o Hembra'),
  body('raza_id').isInt().withMessage('La raza es requerida'),
  body('especie_id').isInt().withMessage('La especie es requerida')
], validateMiddleware, mascotaController.crearMascota);
router.put('/:id', verificarRol('cliente'), [
  body('nombre').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
  body('sexo').optional().isIn(['Macho', 'Hembra']).withMessage('El sexo debe ser Macho o Hembra'),
  body('raza_id').optional().isInt().withMessage('La raza debe ser un número'),
  body('especie_id').optional().isInt().withMessage('La especie debe ser un número')
], validateMiddleware, mascotaController.actualizarMascota);
router.delete('/:id', verificarRol('cliente'), mascotaController.eliminarMascota);

// Rutas para especies y razas (públicas para clientes)
router.get('/especies/all', mascotaController.obtenerEspecies);
router.get('/razas/especie/:especie_id', mascotaController.obtenerRazasPorEspecie);

module.exports = router;
