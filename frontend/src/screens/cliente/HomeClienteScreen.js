import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';
import Header from '../../components/Header';
import Boton from '../../components/Boton';

const HomeClienteScreen = () => {
  const navigation = useNavigation();
  const { user, logout } = useAuth();

  const menuItems = [
    {
      title: 'Mis Mascotas',
      description: 'Gestiona tus mascotas',
      screen: 'Mascotas',
      icon: '🐾'
    },
    {
      title: 'Mis Citas',
      description: 'Ve y agenda tus citas veterinarias',
      screen: 'CitasCliente',
      icon: '📅'
    },
    {
      title: 'Servicios',
      description: 'Explora los servicios disponibles',
      screen: 'Servicios',
      icon: '🏥'
    },
    {
      title: 'Mi Perfil',
      description: 'Actualiza tu información personal',
      screen: 'PerfilCliente',
      icon: '👤'
    }
  ];

  return (
    <View style={styles.container}>
      <Header title="Patas Sin Barreras" />
      <ScrollView style={styles.content}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>
            ¡Hola, {user?.primer_nombre}!
          </Text>
          <Text style={styles.subtitle}>
            Bienvenido a tu panel de cliente
          </Text>
        </View>

        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuDescription}>{item.description}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.logoutSection}>
          <Boton
            title="Cerrar Sesión"
            onPress={logout}
            estilo={styles.botonCerrarSesion}
            estiloTexto={styles.textoBotonCerrarSesion}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcomeSection: {
    marginBottom: 30,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    width: '48%',
    elevation: 5,
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  menuDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
  logoutSection: {
    marginTop: 20,
    marginBottom: 40,
  },
  botonCerrarSesion: {
    backgroundColor: '#dc3545',
  },
  textoBotonCerrarSesion: {
    color: '#fff',
  },
});

export default HomeClienteScreen;
