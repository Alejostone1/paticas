import api from './api';

export const obtenerTodosVeterinarios = async () => {
  try {
    const response = await api.get('/veterinarios');
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const obtenerHorariosDisponibles = async (veterinarioId, fecha) => {
  try {
    const response = await api.get(`/veterinarios/${veterinarioId}/horarios`, {
      params: { fecha }
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const veterinarioApi = {
  // Obtener veterinario por ID
  obtenerVeterinarioPorId: async (id) => {
    try {
      const response = await api.get(`/veterinarios/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Actualizar perfil de veterinario
  actualizarVeterinario: async (id, data) => {
    try {
      const response = await api.put(`/veterinarios/${id}`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
