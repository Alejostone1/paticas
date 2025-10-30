const bcrypt = require('bcrypt');

// Número de rondas para el hashing
const saltRounds = 10;

// Función para hashear una contraseña
const hashearContrasena = async (contrasena) => {
  try {
    const hash = await bcrypt.hash(contrasena, saltRounds);
    return hash;
  } catch (error) {
    console.error('Error al hashear contraseña:', error);
    throw error;
  }
};

// Función para verificar una contraseña contra un hash
const verificarContrasena = async (contrasena, hash) => {
  try {
    const esValida = await bcrypt.compare(contrasena, hash);
    return esValida;
  } catch (error) {
    console.error('Error al verificar contraseña:', error);
    throw error;
  }
};

module.exports = {
  hashearContrasena,
  verificarContrasena
};
