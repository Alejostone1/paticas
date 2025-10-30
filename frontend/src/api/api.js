import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configuración base de la API
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Cambiar según el entorno (desarrollo/producción)
  timeout: 10000, // Timeout de 10 segundos
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token de autorización
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error al obtener token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Error de respuesta del servidor
      const mensajeError = error.response.data?.mensaje || 'Error en el servidor';
      console.error('Error de API:', mensajeError);
      throw new Error(mensajeError);
    } else if (error.request) {
      // Error de red
      console.error('Error de red:', error.message);
      throw new Error('Error de conexión. Verifica tu conexión a internet.');
    } else {
      // Otro tipo de error
      console.error('Error:', error.message);
      throw new Error('Ha ocurrido un error inesperado.');
    }
  }
);

export { api };
