import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Boton from '../../components/Boton';
import { api } from '../../api/api';

const PerfilClienteScreen = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    primer_nombre: user?.primer_nombre || '',
    segundo_nombre: user?.segundo_nombre || '',
    primer_apellido: user?.primer_apellido || '',
    segundo_apellido: user?.segundo_apellido || '',
    telefono: user?.telefono || '',
    direccion: user?.direccion || '',
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleActualizarPerfil = async () => {
    try {
      setLoading(true);

      // Validaciones básicas
      if (!formData.primer_nombre.trim() || !formData.primer_apellido.trim()) {
        Alert.alert('Error', 'Nombre y apellido son obligatorios');
        return;
      }

      if (!formData.telefono.trim()) {
        Alert.alert('Error', 'El teléfono es obligatorio');
        return;
      }

      const response = await api.put('/cliente/perfil', formData);

      if (response.data.exito) {
        updateUser(response.data.usuario);
        Alert.alert('Éxito', 'Perfil actualizado correctamente');
      } else {
        Alert.alert('Error', response.data.mensaje || 'Error al actualizar perfil');
      }
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      Alert.alert('Error', 'No se pudo actualizar el perfil');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Mi Perfil" />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user?.primer_nombre?.charAt(0)?.toUpperCase() || 'U'}
              {user?.primer_apellido?.charAt(0)?.toUpperCase() || ''}
            </Text>
          </View>
          <Text style={styles.emailText}>{user?.correo_electronico}</Text>
          <Text style={styles.roleText}>Cliente</Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Información Personal</Text>

          <Input
            label="Primer Nombre"
            value={formData.primer_nombre}
            onChangeText={(value) => handleInputChange('primer_nombre', value)}
            placeholder="Ingresa tu primer nombre"
          />

          <Input
            label="Segundo Nombre"
            value={formData.segundo_nombre}
            onChangeText={(value) => handleInputChange('segundo_nombre', value)}
            placeholder="Ingresa tu segundo nombre (opcional)"
          />

          <Input
            label="Primer Apellido"
            value={formData.primer_apellido}
            onChangeText={(value) => handleInputChange('primer_apellido', value)}
            placeholder="Ingresa tu primer apellido"
          />

          <Input
            label="Segundo Apellido"
            value={formData.segundo_apellido}
            onChangeText={(value) => handleInputChange('segundo_apellido', value)}
            placeholder="Ingresa tu segundo apellido (opcional)"
          />

          <Input
            label="Teléfono"
            value={formData.telefono}
            onChangeText={(value) => handleInputChange('telefono', value)}
            placeholder="Ingresa tu teléfono"
            keyboardType="phone-pad"
          />

          <Input
            label="Dirección"
            value={formData.direccion}
            onChangeText={(value) => handleInputChange('direccion', value)}
            placeholder="Ingresa tu dirección (opcional)"
            multiline
            numberOfLines={3}
          />

          <View style={styles.buttonContainer}>
            <Boton
              title="Actualizar Perfil"
              onPress={handleActualizarPerfil}
              loading={loading}
              disabled={loading}
            />
          </View>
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
  profileSection: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  emailText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  roleText: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: 'bold',
  },
  formSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: 20,
  },
});

export default PerfilClienteScreen;
