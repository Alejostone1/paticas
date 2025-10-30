import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { mascotaAPI } from '../../api/mascota.api';
import Loader from '../../components/Loader';
import MascotaCard from '../../components/MascotaCard';

const MascotasVeterinarioScreen = ({ navigation }) => {
  const [mascotas, setMascotas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarMascotas();
  }, []);

  const cargarMascotas = async () => {
    try {
      setLoading(true);
      const response = await mascotaAPI.getTodasLasMascotas();
      if (response.exito) {
        setMascotas(response.mascotas);
      } else {
        Alert.alert('Error', response.mensaje || 'Error al cargar mascotas');
      }
    } catch (error) {
      console.error('Error al cargar mascotas:', error);
      Alert.alert('Error', 'No se pudieron cargar las mascotas');
    } finally {
      setLoading(false);
    }
  };

  const renderMascota = ({ item }) => (
    <MascotaCard
      mascota={item}
      onPress={() => {
        // Navegar a detalles de mascota si es necesario
        // navigation.navigate('DetalleMascota', { mascota: item });
      }}
      showCliente={true} // Mostrar nombre del cliente
    />
  );

  if (loading) {
    return <Loader />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todas las Mascotas</Text>
      {mascotas.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay mascotas registradas</Text>
        </View>
      ) : (
        <FlatList
          data={mascotas}
          renderItem={renderMascota}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
  },
});

export default MascotasVeterinarioScreen;
