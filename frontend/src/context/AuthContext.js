import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../api/auth.api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay un token almacenado al iniciar la app
    verificarTokenAlmacenado();
  }, []);

  const verificarTokenAlmacenado = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');

      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        // Aquí podrías verificar el token con el servidor si es necesario
      }
    } catch (error) {
      console.error('Error al verificar token almacenado:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (correo, contrasena) => {
    try {
      const response = await authAPI.iniciarSesion({
        correo_electronico: correo,
        contrasena
      });

      if (response.exito) {
        const { token, usuario } = response;

        // Almacenar token y datos de usuario
        await AsyncStorage.setItem('token', token);
        await AsyncStorage.setItem('user', JSON.stringify(usuario));

        setUser(usuario);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error en login:', error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.registrar(userData);

      if (response.exito) {
        const { token, usuario } = response;

        // Almacenar token y datos de usuario
        await AsyncStorage.setItem('token', token);
        await AsyncStorage.setItem('user', JSON.stringify(usuario));

        setUser(usuario);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error en registro:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      setUser(null);
    } catch (error) {
      console.error('Error en logout:', error);
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
