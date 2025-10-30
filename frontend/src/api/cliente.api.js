import { api } from './api';

export const clienteAPI = {
  // Obtener mascotas del cliente
  getMascotas: async () => {
    try {
      const response = await api.get('/cliente/mascotas');
      return response.data;
    } catch (error) {
      console.error('Error al obtener mascotas:', error);
      throw error;
    }
  }
};
