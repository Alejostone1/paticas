import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';
import Header from '../../components/Header';
import Boton from '../../components/Boton';
import Loader from '../../components/Loader';
import MascotaCard from '../../components/MascotaCard';
import EmptyState from '../../components/EmptyState';
import { obtenerMascotasCliente } from '../../api/mascota.api';

const MascotasScreen = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [mascotas, setMascotas] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarMascotas = useCallback(async () => {
    try {
      setLoading(true);
      const response = await obtenerMascotasCliente();
      setMascotas(response.mascotas || []);
    } catch (error) {
      console.error('Error al cargar mascotas:', error);
      Alert.alert('Error', 'No se pudieron cargar las mascotas');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargarMascotas();
      return () => {
        // Optional: cleanup function
      };
    }, [cargarMascotas])
  );

  const handleAgregarMascota = () => {
    navigation.navigate('AgregarMascota');
  };

  const handleEditarMascota = (mascota) => {
    // Navegar a pantalla de editar mascota
    Alert.alert('Próximamente', 'Función de editar mascota próximamente');
  };

  const renderMascota = ({ item }) => (
    <MascotaCard
      mascota={item}
      onPress={() => handleEditarMascota(item)}
    />
  );

  const renderEmpty = () => (
    <EmptyState
      message="No tienes mascotas registradas"
      buttonTitle="Agregar Mascota"
      onButtonPress={handleAgregarMascota}
    />
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Header title="Mis Mascotas" />
        <Loader />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Mis Mascotas" />
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Mis Mascotas</Text>
          <TouchableOpacity onPress={handleAgregarMascota}>
            <Text style={styles.addText}>+ Agregar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={mascotas}
          renderItem={renderMascota}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </View>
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
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  addText: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  addButton: {
    minWidth: 200,
  },
});

export default MascotasScreen;
