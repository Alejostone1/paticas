import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';
import Header from '../../components/Header';
import Boton from '../../components/Boton';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import { api } from '../../api/api';
import { formatDate } from '../../utils/formatDate';

const CitasClienteScreen = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarCitas();
  }, []);

  const cargarCitas = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cliente/citas');
      setCitas(response.data.citas || []);
    } catch (error) {
      console.error('Error al cargar citas:', error);
      Alert.alert('Error', 'No se pudieron cargar las citas');
    } finally {
      setLoading(false);
    }
  };

  const handleAgendarCita = () => {
    // Navegar a pantalla de agendar cita
    Alert.alert('Próximamente', 'Función de agendar cita próximamente');
  };

  const handleVerDetalleCita = (cita) => {
    // Navegar a detalle de cita
    Alert.alert('Próximamente', 'Detalle de cita próximamente');
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'Pendiente':
        return '#ffc107';
      case 'Completada':
        return '#28a745';
      case 'Cancelada':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const renderCita = ({ item }) => (
    <TouchableOpacity
      style={styles.citaCard}
      onPress={() => handleVerDetalleCita(item)}
    >
      <View style={styles.citaHeader}>
        <Text style={styles.mascotaNombre}>{item.mascota?.nombre}</Text>
        <View style={[styles.estadoBadge, { backgroundColor: getEstadoColor(item.estado) }]}>
          <Text style={styles.estadoText}>{item.estado}</Text>
        </View>
      </View>

      <View style={styles.citaInfo}>
        <Text style={styles.veterinarioNombre}>
          Dr. {item.veterinario?.primer_nombre} {item.veterinario?.primer_apellido}
        </Text>
        <Text style={styles.servicioNombre}>{item.servicio?.nombre}</Text>
        <Text style={styles.fechaHora}>
          {formatDate(item.fecha)} - {item.hora_inicio}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <EmptyState
      icon="📅"
      title="No tienes citas agendadas"
      subtitle="Agenda tu primera cita veterinaria"
      actionText="Agendar Cita"
      onAction={handleAgendarCita}
    />
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Header title="Mis Citas" />
        <Loader />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Mis Citas" />
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Mis Citas</Text>
          <TouchableOpacity onPress={handleAgendarCita}>
            <Text style={styles.addText}>+ Agendar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={citas}
          renderItem={renderCita}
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
  citaCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  citaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mascotaNombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  estadoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  estadoText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  citaInfo: {
    gap: 4,
  },
  veterinarioNombre: {
    fontSize: 16,
    color: '#666',
  },
  servicioNombre: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  fechaHora: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: 'bold',
  },
});

export default CitasClienteScreen;
