import axios from './api';

export const obtenerTodosServicios = async () => {
  try {
    const response = await axios.get('/servicios'); // Assuming this is the correct endpoint
    return response.data;
  } catch (error) {
    console.error('Error al obtener todos los servicios:', error);
    throw error;
  }
};
