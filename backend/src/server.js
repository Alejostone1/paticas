require('dotenv').config();
const app = require('./app');

// Puerto del servidor
const PORT = process.env.PORT || 5000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
  console.log(`Base de datos: ${process.env.DB_NAME || 'patassinbarreras'}`);
});
