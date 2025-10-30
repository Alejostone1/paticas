import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Input from '../../components/Input';
import Boton from '../../components/Boton';
import { useAuth } from '../../hooks/useAuth';

const RegistroScreen = () => {
  const navigation = useNavigation();
  const { register, login } = useAuth();

  const [formulario, setFormulario] = useState({
    primer_nombre: '',
    segundo_nombre: '',
    primer_apellido: '',
    segundo_apellido: '',
    correo_electronico: '',
    contrasena: '',
    confirmar_contrasena: '',
    telefono: '',
    direccion: '',
    rol: 'cliente' // Valor por defecto
  });

  const [cargando, setCargando] = useState(false);

  const actualizarCampo = (campo, valor) => {
    setFormulario({ ...formulario, [campo]: valor });
  };

  const validarFormulario = () => {
    if (!formulario.primer_nombre.trim()) {
      Alert.alert('Error', 'El primer nombre es obligatorio');
      return false;
    }
    if (!formulario.primer_apellido.trim()) {
      Alert.alert('Error', 'El primer apellido es obligatorio');
      return false;
    }
    if (!formulario.correo_electronico.trim()) {
      Alert.alert('Error', 'El correo electrónico es obligatorio');
      return false;
    }
    if (!formulario.contrasena) {
      Alert.alert('Error', 'La contraseña es obligatoria');
      return false;
    }
    if (formulario.contrasena.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return false;
    }
    if (formulario.contrasena !== formulario.confirmar_contrasena) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return false;
    }
    if (!formulario.telefono.trim()) {
      Alert.alert('Error', 'El teléfono es obligatorio');
      return false;
    }
    return true;
  };

  const manejarRegistro = async () => {
    if (!validarFormulario()) return;

    setCargando(true);
    try {
      const datosRegistro = {
        primer_nombre: formulario.primer_nombre,
        segundo_nombre: formulario.segundo_nombre,
        primer_apellido: formulario.primer_apellido,
        segundo_apellido: formulario.segundo_apellido,
        correo_electronico: formulario.correo_electronico,
        contrasena: formulario.contrasena,
        telefono: formulario.telefono,
        direccion: formulario.direccion,
        rol: formulario.rol
      };

      const exito = await register(datosRegistro);

      if (exito) {
        Alert.alert('Éxito', 'Usuario registrado correctamente');
        // La navegación se maneja en el contexto de auth
      } else {
        Alert.alert('Error', 'Error al registrar usuario');
      }
    } catch (error) {
      console.error('Error en registro:', error);
      const mensaje = error.response?.data?.mensaje || 'Error al registrar usuario';
      Alert.alert('Error', mensaje);
    } finally {
      setCargando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor}>
      <Text style={estilos.titulo}>Registro</Text>

      <Input
        placeholder="Primer nombre *"
        value={formulario.primer_nombre}
        onChangeText={(valor) => actualizarCampo('primer_nombre', valor)}
      />

      <Input
        placeholder="Segundo nombre"
        value={formulario.segundo_nombre}
        onChangeText={(valor) => actualizarCampo('segundo_nombre', valor)}
      />

      <Input
        placeholder="Primer apellido *"
        value={formulario.primer_apellido}
        onChangeText={(valor) => actualizarCampo('primer_apellido', valor)}
      />

      <Input
        placeholder="Segundo apellido"
        value={formulario.segundo_apellido}
        onChangeText={(valor) => actualizarCampo('segundo_apellido', valor)}
      />

      <Input
        placeholder="Correo electrónico *"
        value={formulario.correo_electronico}
        onChangeText={(valor) => actualizarCampo('correo_electronico', valor)}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        placeholder="Contraseña *"
        value={formulario.contrasena}
        onChangeText={(valor) => actualizarCampo('contrasena', valor)}
        secureTextEntry
      />

      <Input
        placeholder="Confirmar contraseña *"
        value={formulario.confirmar_contrasena}
        onChangeText={(valor) => actualizarCampo('confirmar_contrasena', valor)}
        secureTextEntry
      />

      <Input
        placeholder="Teléfono *"
        value={formulario.telefono}
        onChangeText={(valor) => actualizarCampo('telefono', valor)}
        keyboardType="phone-pad"
      />

      <Input
        placeholder="Dirección"
        value={formulario.direccion}
        onChangeText={(valor) => actualizarCampo('direccion', valor)}
      />

      <Text style={estilos.etiqueta}>Rol:</Text>
      <View style={estilos.contenedorRol}>
        {['cliente', 'veterinario'].map((opcion) => (
          <Boton
            key={opcion}
            title={opcion.charAt(0).toUpperCase() + opcion.slice(1)}
            onPress={() => actualizarCampo('rol', opcion)}
            estilo={[
              estilos.botonRol,
              formulario.rol === opcion && estilos.botonRolSeleccionado
            ]}
            estiloTexto={[
              estilos.textoBotonRol,
              formulario.rol === opcion && estilos.textoBotonRolSeleccionado
            ]}
          />
        ))}
      </View>

      <Boton
        title={cargando ? 'Registrando...' : 'Registrarse'}
        onPress={manejarRegistro}
        disabled={cargando}
        estilo={estilos.botonRegistro}
      />

      <Boton
        title="¿Ya tienes cuenta? Inicia sesión"
        onPress={() => navigation.navigate('Login')}
        estilo={estilos.botonIniciarSesion}
        estiloTexto={estilos.textoBotonIniciarSesion}
      />
    </ScrollView>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  etiqueta: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    color: '#333',
  },
  contenedorRol: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  botonRol: {
    flex: 1,
    marginHorizontal: 5,
    backgroundColor: '#f0f0f0',
  },
  botonRolSeleccionado: {
    backgroundColor: '#007bff',
  },
  textoBotonRol: {
    color: '#333',
  },
  textoBotonRolSeleccionado: {
    color: '#fff',
  },
  botonRegistro: {
    marginTop: 20,
    marginBottom: 10,
  },
  botonIniciarSesion: {
    backgroundColor: 'transparent',
  },
  textoBotonIniciarSesion: {
    color: '#007bff',
  },
});

export default RegistroScreen;
