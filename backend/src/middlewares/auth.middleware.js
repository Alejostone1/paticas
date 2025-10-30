const { verificarToken } = require('../utils/token');

// Middleware para verificar token JWT
const verificarAutenticacion = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({
      exito: false,
      mensaje: 'Acceso denegado. Token no proporcionado.'
    });
  }

  try {
    const decoded = verificarToken(token);
    console.log('Decoded token:', decoded);
    req.usuario = decoded; // Agregar información del usuario a la solicitud
    console.log('Assigned req.usuario.rol:', req.usuario.rol);
    next();
  } catch (error) {
    return res.status(401).json({
      exito: false,
      mensaje: 'Token inválido.'
    });
  }
};

// Middleware para verificar roles específicos
const verificarRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({
        exito: false,
        mensaje: 'Usuario no autenticado.'
      });
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        exito: false,
        mensaje: 'Acceso denegado. Rol insuficiente.'
      });
    }

    next();
  };
};

module.exports = {
  verificarAutenticacion,
  verificarRol
};
