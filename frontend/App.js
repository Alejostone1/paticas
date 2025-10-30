import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { AuthProvider } from './context/AuthContext';
import AppNavigator from './navigation/AppNavigator';

const App = () => {
  return (
    <AuthProvider>
      <View style={estilos.contenedor}>
        <StatusBar barStyle="light-content" backgroundColor="#007bff" />
        <AppNavigator />
      </View>
    </AuthProvider>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
});

export default App;
