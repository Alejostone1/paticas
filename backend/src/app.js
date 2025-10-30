const express = require('express');
const { configurarServidor } = require('./config/serverConfig');
const authRoutes = require('./routes/auth.routes');
const clienteRoutes = require('./routes/cliente.routes');
const mascotaRoutes = require('./routes/mascota.routes');
const veterinarioRoutes = require('./routes/veterinario.routes');
const logger = require('./config/logger');

// Crear aplicación Express
const app = express();

// Configurar servidor con middlewares
configurarServidor(app);

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/cliente', clienteRoutes);
app.use('/api/mascotas', mascotaRoutes);
app.use('/api/veterinarios', veterinarioRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Patas Sin Barreras funcionando correctamente.',
    version: '1.0.0'
  });
});

// Ruta de bienvenida con logging
app.get('/welcome', (req, res) => {
  logger.info(`Request received: ${req.method} ${req.path}`);
  res.json({
    message: 'Welcome to Patas Sin Barreras API!'
  });
});

// Middleware de manejo de errores global
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({
    exito: false,
    mensaje: 'Error interno del servidor.'
  });
});

module.exports = app;
