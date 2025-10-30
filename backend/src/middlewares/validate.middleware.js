const { validationResult } = require('express-validator');

const validateMiddleware = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      exito: false,
      errores: errors.array(),
    });
  }
  next();
};

module.exports = validateMiddleware;
