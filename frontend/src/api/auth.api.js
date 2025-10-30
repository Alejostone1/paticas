import { api } from './api';

export const authAPI = {
  // Registrar un nuevo usuario
  registrar: async (userData) => {
    try {
      const response = await api.post('/auth/registrar', userData);
      return response.data;
    } catch (error) {
      console.error('Error al registrar usuario:', error);
      throw error;
    }
  },

  // Iniciar sesión
  iniciarSesion: async (credentials) => {
    try {
      const response = await api.post('/auth/iniciar-sesion', credentials);
      return response.data;
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      throw error;
    }
  }
};
