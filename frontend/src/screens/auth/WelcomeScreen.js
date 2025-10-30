import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import Boton from '../../components/Boton';
import { useNavigation } from '@react-navigation/native';

const WelcomeScreen = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={{ uri: 'https://via.placeholder.com/200x200.png?text=Logo' }} // Placeholder image
      style={estilos.background}
      resizeMode="cover"
    >
      <View style={estilos.overlay}>
        {/* Header */}
        <View style={estilos.header}>
          <Text style={estilos.headerText}>Patas Sin Barreras</Text>
        </View>

        {/* Main Content */}
        <View style={estilos.mainContent}>
          <Text style={estilos.welcomeText}>Bienvenido a Patas Sin Barreras</Text>
          <Text style={estilos.subtitleText}>Tu mejor amigo merece lo mejor</Text>
          <Boton
            title="Iniciar Sesión"
            onPress={() => navigation.navigate('Login')}
            estilo={estilos.botonPrincipal}
          />
          <Boton
            title="Registrarse"
            onPress={() => navigation.navigate('Registro')}
            estilo={estilos.botonSecundario}
            estiloTexto={estilos.textoBotonSecundario}
          />
        </View>

        {/* Footer */}
        <View style={estilos.footer}>
          <Text style={estilos.footerText}>© 2023 Patas Sin Barreras. Todos los derechos reservados.</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

const estilos = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // Oscurecer la imagen de fondo
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  header: {
    padding: 15,
    width: '100%',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitleText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
  },
  botonPrincipal: {
    width: 200,
    marginBottom: 15,
    backgroundColor: '#007bff',
  },
  botonSecundario: {
    width: 200,
    backgroundColor: 'transparent',
    borderColor: '#fff',
    borderWidth: 1,
  },
  textoBotonSecundario: {
    color: '#fff',
  },
  footer: {
    padding: 10,
    width: '100%',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#fff',
  },
});

export default WelcomeScreen;
