const jwt = require('jsonwebtoken');

// Clave secreta para JWT (debe estar en variables de entorno)
const claveSecreta = process.env.JWT_SECRET || 'clave_secreta_por_defecto';

// Función para generar un token JWT
const generarToken = (payload) => {
  try {
    const token = jwt.sign(payload, claveSecreta, { expiresIn: '24h' });
    return token;
  } catch (error) {
    console.error('Error al generar token:', error);
    throw error;
  }
};

// Función para verificar un token JWT
const verificarToken = (token) => {
  try {
    const decoded = jwt.verify(token, claveSecreta);
    return decoded;
  } catch (error) {
    console.error('Error al verificar token:', error);
    throw error;
  }
};

module.exports = {
  generarToken,
  verificarToken
};
