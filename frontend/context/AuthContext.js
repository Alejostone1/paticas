import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../src/api/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Cargar token y usuario al iniciar la app
  useEffect(() => {
    cargarDatosAutenticacion();
  }, []);

  const cargarDatosAutenticacion = async () => {
    try {
      const tokenGuardado = await AsyncStorage.getItem('token');
      const usuarioGuardado = await AsyncStorage.getItem('usuario');

      if (tokenGuardado && usuarioGuardado) {
        setToken(tokenGuardado);
        setUsuario(JSON.parse(usuarioGuardado));
        // Configurar token en las cabeceras de la API
        api.defaults.headers.common['Authorization'] = `Bearer ${tokenGuardado}`;
      }
    } catch (error) {
      console.error('Error al cargar datos de autenticación:', error);
    } finally {
      setCargando(false);
    }
  };

  const login = async (correo, contrasena) => {
    try {
      const respuesta = await api.post('/auth/iniciar-sesion', {
        correo_electronico: correo,
        contrasena: contrasena
      });

      if (respuesta.data.exito) {
        const { token: nuevoToken, usuario: datosUsuario } = respuesta.data;

        // Guardar en AsyncStorage
        await AsyncStorage.setItem('token', nuevoToken);
        await AsyncStorage.setItem('usuario', JSON.stringify(datosUsuario));

        // Actualizar estado
        setToken(nuevoToken);
        setUsuario(datosUsuario);

        // Configurar token en las cabeceras de la API
        api.defaults.headers.common['Authorization'] = `Bearer ${nuevoToken}`;

        return true;
      }
      return false;
    } catch (error) {
      console.error('Error en login:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Limpiar AsyncStorage
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('usuario');

      // Limpiar estado
      setToken(null);
      setUsuario(null);

      // Remover token de las cabeceras de la API
      delete api.defaults.headers.common['Authorization'];
    } catch (error) {
      console.error('Error en logout:', error);
    }
  };

  const actualizarUsuario = async (datosActualizados) => {
    try {
      const usuarioActualizado = { ...usuario, ...datosActualizados };
      await AsyncStorage.setItem('usuario', JSON.stringify(usuarioActualizado));
      setUsuario(usuarioActualizado);
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
    }
  };

  const valor = {
    usuario,
    token,
    cargando,
    login,
    logout,
    actualizarUsuario,
    estaAutenticado: !!usuario
  };

  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider>
  );
};
