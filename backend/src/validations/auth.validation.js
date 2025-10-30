const { body, validationResult } = require('express-validator');

// Validaciones para el registro de usuario
const validarRegistro = [
  body('primer_nombre')
    .notEmpty()
    .withMessage('El primer nombre es obligatorio')
    .isLength({ min: 2, max: 30 })
    .withMessage('El primer nombre debe tener entre 2 y 30 caracteres'),

  body('segundo_nombre')
    .optional()
    .isLength({ max: 30 })
    .withMessage('El segundo nombre no puede exceder 30 caracteres'),

  body('primer_apellido')
    .notEmpty()
    .withMessage('El primer apellido es obligatorio')
    .isLength({ min: 2, max: 30 })
    .withMessage('El primer apellido debe tener entre 2 y 30 caracteres'),

  body('segundo_apellido')
    .optional()
    .isLength({ max: 30 })
    .withMessage('El segundo apellido no puede exceder 30 caracteres'),

  body('correo_electronico')
    .isEmail()
    .withMessage('Debe proporcionar un correo electrónico válido')
    .normalizeEmail(),

  body('contrasena')
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener al menos 6 caracteres'),

  body('telefono')
    .isLength({ min: 7, max: 15 })
    .withMessage('El teléfono debe tener entre 7 y 15 caracteres'),

  body('direccion')
    .optional()
    .isLength({ max: 200 })
    .withMessage('La dirección no puede exceder 200 caracteres'),

  body('rol')
    .optional()
    .isIn(['cliente', 'veterinario', 'administrador'])
    .withMessage('El rol debe ser cliente, veterinario o administrador')
];

// Validaciones para el inicio de sesión
const validarInicioSesion = [
  body('correo_electronico')
    .isEmail()
    .withMessage('Debe proporcionar un correo electrónico válido')
    .normalizeEmail(),

  body('contrasena')
    .notEmpty()
    .withMessage('La contraseña es obligatoria')
];

// Función para manejar errores de validación
const manejarErroresValidacion = (req, res, next) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({
      exito: false,
      mensaje: 'Errores de validación',
      errores: errores.array()
    });
  }
  next();
};

module.exports = {
  validarRegistro,
  validarInicioSesion,
  manejarErroresValidacion
};
