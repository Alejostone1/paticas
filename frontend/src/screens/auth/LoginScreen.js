import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Input from '../../components/Input';
import Boton from '../../components/Boton';
import { useAuth } from '../../hooks/useAuth';

const LoginScreen = () => {
  const navigation = useNavigation();
  const { login } = useAuth();

  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [cargando, setCargando] = useState(false);

  const validarFormulario = () => {
    if (!correo.trim()) {
      Alert.alert('Error', 'El correo electrónico es obligatorio');
      return false;
    }
    if (!contrasena) {
      Alert.alert('Error', 'La contraseña es obligatoria');
      return false;
    }
    return true;
  };

  const manejarInicioSesion = async () => {
    if (!validarFormulario()) return;

    setCargando(true);
    try {
      const exito = await login(correo, contrasena);
      if (exito) {
        Alert.alert('Éxito', 'Inicio de sesión exitoso');
        // La navegación se maneja automáticamente en el contexto
      } else {
        Alert.alert('Error', 'Credenciales inválidas');
      }
    } catch (error) {
      console.error('Error en inicio de sesión:', error);
      Alert.alert('Error', 'Error al iniciar sesión. Inténtalo de nuevo.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Iniciar Sesión</Text>

      <Input
        placeholder="Correo electrónico"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        placeholder="Contraseña"
        value={contrasena}
        onChangeText={setContrasena}
        secureTextEntry
      />

      <Boton
        title={cargando ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        onPress={manejarInicioSesion}
        disabled={cargando}
        estilo={estilos.botonIniciarSesion}
      />

      <Boton
        title="¿No tienes cuenta? Regístrate"
        onPress={() => navigation.navigate('Registro')}
        estilo={estilos.botonRegistro}
        estiloTexto={estilos.textoBotonRegistro}
      />
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  botonIniciarSesion: {
    marginTop: 20,
    marginBottom: 10,
  },
  botonRegistro: {
    backgroundColor: 'transparent',
  },
  textoBotonRegistro: {
    color: '#007bff',
  },
});

export default LoginScreen;
