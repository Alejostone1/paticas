import { api } from './api';

export const obtenerMascotasCliente = async () => {
  try {
    const response = await api.get('/cliente/mascotas');
    return response.data;
  } catch (error) {
    console.error('Error al obtener mascotas del cliente:', error);
    throw error;
  }
};

export const mascotaAPI = {
  // Obtener todas las mascotas (para veterinarios)
  getTodasLasMascotas: async () => {
    try {
      const response = await api.get('/mascotas/all');
      return response.data;
    } catch (error) {
      console.error('Error al obtener todas las mascotas:', error);
      throw error;
    }
  },

  // Obtener mascota por ID
  getMascotaById: async (id) => {
    try {
      const response = await api.get(`/mascotas/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener mascota:', error);
      throw error;
    }
  },

  // Crear nueva mascota
  crearMascota: async (mascotaData) => {
    try {
      const response = await api.post('/mascotas/', mascotaData);
      return response.data;
    } catch (error) {
      console.error('Error al crear mascota:', error);
      throw error;
    }
  },

  // Actualizar mascota
  actualizarMascota: async (id, mascotaData) => {
    try {
      const response = await api.put(`/mascotas/${id}`, mascotaData);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar mascota:', error);
      throw error;
    }
  },

  // Eliminar mascota
  eliminarMascota: async (id) => {
    try {
      const response = await api.delete(`/mascotas/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al eliminar mascota:', error);
      throw error;
    }
  },

  // Obtener especies
  getEspecies: async () => {
    try {
      const response = await api.get('/mascotas/especies/all');
      return response.data;
    } catch (error) {
      console.error('Error al obtener especies:', error);
      throw error;
    }
  },

  // Obtener razas por especie
  getRazasPorEspecie: async (especieId) => {
    try {
      const response = await api.get(`/mascotas/razas/especie/${especieId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener razas:', error);
      throw error;
    }
  }
};
