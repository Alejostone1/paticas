import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const Boton = ({ title, titulo, onPress, estilo, estiloTexto, disabled }) => {
  const buttonTitle = title || titulo; // Support both title and titulo props

  return (
    <TouchableOpacity
      style={[estilos.boton, estilo, disabled && estilos.botonDeshabilitado]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={[estilos.textoBoton, estiloTexto]}>{buttonTitle}</Text>
    </TouchableOpacity>
  );
};

const estilos = StyleSheet.create({
  boton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  botonDeshabilitado: {
    backgroundColor: '#cccccc',
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Boton;
