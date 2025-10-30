import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../hooks/useAuth';
import AuthNavigator from './AuthNavigator';
import ClienteNavigator from './ClienteNavigator';
import VeterinarioNavigator from './VeterinarioNavigator';
import Loader from '../components/Loader';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  return (
    <NavigationContainer>
      {user ? (
        // Usuario autenticado - mostrar navigator según rol
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {user.rol === 'cliente' && (
            <Stack.Screen name="Cliente" component={ClienteNavigator} />
          )}
          {user.rol === 'veterinario' && (
            <Stack.Screen name="Veterinario" component={VeterinarioNavigator} />
          )}
          {user.rol === 'administrador' && (
            <Stack.Screen name="Cliente" component={ClienteNavigator} /> // Temporalmente usar ClienteNavigator
          )}
        </Stack.Navigator>
      ) : (
        // Usuario no autenticado - mostrar auth navigator
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;
