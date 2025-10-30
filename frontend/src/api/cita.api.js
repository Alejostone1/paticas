import axios from './api'; // Assuming 'api.js' exports an axios instance

export const crearCita = async (citaData) => {
  try {
    const response = await axios.post('/citas', citaData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const obtenerCitasCliente = async () => {
  try {
    const response = await axios.get('/cliente/citas');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const obtenerCitasVeterinario = async (veterinarioId) => {
  try {
    const response = await axios.get(`/veterinario/${veterinarioId}/citas`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
