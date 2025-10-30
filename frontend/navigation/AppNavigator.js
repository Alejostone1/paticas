import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../src/hooks/useAuth';
import AuthNavigator from '../src/navigation/AuthNavigator';
import ClienteNavigator from '../src/navigation/ClienteNavigator';
import VeterinarioNavigator from '../src/navigation/VeterinarioNavigator';
import Loader from '../src/components/Loader';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { estaAutenticado, usuario, cargando } = useAuth();

  // Mostrar loader mientras se verifica la autenticación
  if (cargando) {
    return <Loader />;
  }

  return (
    <NavigationContainer>
      {!estaAutenticado ? (
        // Usuario no autenticado: mostrar AuthNavigator
        <AuthNavigator />
      ) : (
        // Usuario autenticado: mostrar navigator según rol
        (() => {
          switch (usuario.rol) {
            case 'cliente':
              return <ClienteNavigator />;
            case 'veterinario':
              return <VeterinarioNavigator />;
            case 'administrador':
              // Por ahora usar ClienteNavigator, se puede crear AdministradorNavigator después
              return <ClienteNavigator />;
            default:
              return <AuthNavigator />;
          }
        })()
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;
