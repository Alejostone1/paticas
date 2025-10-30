import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeClienteScreen from '../screens/cliente/HomeClienteScreen';
import MascotasScreen from '../screens/cliente/MascotasScreen';
import AgregarMascotaScreen from '../screens/cliente/AgregarMascotaScreen';
import CitasClienteScreen from '../screens/cliente/CitasClienteScreen';
import PerfilClienteScreen from '../screens/cliente/PerfilClienteScreen';
import AgendarCitaScreen from '../screens/cliente/AgendarCitaScreen';

const Stack = createStackNavigator();

const ClienteNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeCliente"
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
        name="HomeCliente"
        component={HomeClienteScreen}
        options={{
          title: 'Inicio',
        }}
      />
      <Stack.Screen
        name="Mascotas"
        component={MascotasScreen}
        options={{
          title: 'Mis Mascotas',
        }}
      />
      <Stack.Screen
        name="AgregarMascota"
        component={AgregarMascotaScreen}
        options={{
          title: 'Agregar Mascota',
        }}
      />
      <Stack.Screen
        name="CitasCliente"
        component={CitasClienteScreen}
        options={{
          title: 'Mis Citas',
        }}
      />
      <Stack.Screen
        name="PerfilCliente"
        component={PerfilClienteScreen}
        options={{
          title: 'Mi Perfil',
        }}
      />
      <Stack.Screen
        name="AgendarCita"
        component={AgendarCitaScreen}
        options={{
          title: 'Agendar Cita',
        }}
      />
    </Stack.Navigator>
  );
};

export default ClienteNavigator;
