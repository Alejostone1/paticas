const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// Función para configurar el servidor Express
const configurarServidor = (app) => {
  // Middleware para logging de solicitudes
  app.use(morgan('combined'));

  // Middleware para permitir CORS
  app.use(cors({
    origin: ['http://localhost:19006', 'http://localhost:8081'], // Allow multiple origins
    credentials: true
  }));

  // Middleware para parsear JSON
  app.use(express.json());

  // Middleware para parsear datos de formularios
  app.use(express.urlencoded({ extended: true }));

  console.log('Servidor configurado con CORS y Morgan.');
};

module.exports = {
  configurarServidor
};
