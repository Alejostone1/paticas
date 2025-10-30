import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeVeterinarioScreen from '../screens/veterinario/HomeVeterinarioScreen';
import CitasVeterinarioScreen from '../screens/veterinario/CitasVeterinarioScreen';
import PerfilVeterinarioScreen from '../screens/veterinario/PerfilVeterinarioScreen';
import HorariosScreen from '../screens/veterinario/HorariosScreen';
import MascotasVeterinarioScreen from '../screens/veterinario/MascotasVeterinarioScreen';

const Stack = createStackNavigator();

const VeterinarioNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeVeterinario"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007bff',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="HomeVeterinario"
        component={HomeVeterinarioScreen}
        options={{
          title: 'Inicio Veterinario',
        }}
      />
      <Stack.Screen
        name="CitasVeterinario"
        component={CitasVeterinarioScreen}
        options={{
          title: 'Citas',
        }}
      />
      <Stack.Screen
        name="PerfilVeterinario"
        component={PerfilVeterinarioScreen}
        options={{
          title: 'Mi Perfil',
        }}
      />
      <Stack.Screen
        name="Horarios"
        component={HorariosScreen}
        options={{
          title: 'Mis Horarios',
        }}
      />
      <Stack.Screen
        name="MascotasVeterinario"
        component={MascotasVeterinarioScreen}
        options={{
          title: 'Mascotas',
        }}
      />
    </Stack.Navigator>
  );
};

export default VeterinarioNavigator;
