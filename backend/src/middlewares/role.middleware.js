const authMiddleware = require('./auth.middleware');

// Middleware para verificar roles específicos
const roleMiddleware = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({
        exito: false,
        mensaje: 'Usuario no autenticado.'
      });
    }

    if (!rolesPermitidos.flat().includes(req.usuario.rol)) {
      return res.status(403).json({
        exito: false,
        mensaje: 'Acceso denegado. Rol insuficiente.'
      });
    }

    next();
  };
};

module.exports = roleMiddleware;
