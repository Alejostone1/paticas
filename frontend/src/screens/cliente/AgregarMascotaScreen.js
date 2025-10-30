import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  TextInput,
  Picker
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/Header';
import Boton from '../../components/Boton';
import Loader from '../../components/Loader';
import { mascotaAPI } from '../../api/mascota.api';

const AgregarMascotaScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [especies, setEspecies] = useState([]);
  const [razas, setRazas] = useState([]);
  const [formData, setFormData] = useState({
    nombre: '',
    sexo: '',
    peso: '',
    edad: '',
    especie_id: '',
    raza_id: ''
  });

  useEffect(() => {
    cargarEspecies();
  }, []);

  useEffect(() => {
    if (formData.especie_id) {
      cargarRazas(formData.especie_id);
    } else {
      setRazas([]);
      setFormData(prev => ({ ...prev, raza_id: '' }));
    }
  }, [formData.especie_id]);

  const cargarEspecies = async () => {
    try {
      const response = await mascotaAPI.getEspecies();
      setEspecies(response.especies || []);
    } catch (error) {
      console.error('Error al cargar especies:', error);
      Alert.alert('Error', 'No se pudieron cargar las especies');
    }
  };

  const cargarRazas = async (especieId) => {
    try {
      const response = await mascotaAPI.getRazasPorEspecie(especieId);
      setRazas(response.razas || []);
    } catch (error) {
      console.error('Error al cargar razas:', error);
      Alert.alert('Error', 'No se pudieron cargar las razas');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validarFormulario = () => {
    if (!formData.nombre.trim()) {
      Alert.alert('Error', 'El nombre es requerido');
      return false;
    }
    if (!formData.sexo) {
      Alert.alert('Error', 'El sexo es requerido');
      return false;
    }
    if (!formData.especie_id) {
      Alert.alert('Error', 'La especie es requerida');
      return false;
    }
    if (!formData.raza_id) {
      Alert.alert('Error', 'La raza es requerida');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validarFormulario()) return;

    setLoading(true);
    try {
      const mascotaData = {
        nombre: formData.nombre.trim(),
        sexo: formData.sexo,
        peso: formData.peso ? parseFloat(formData.peso) : null,
        edad: formData.edad ? parseInt(formData.edad) : null,
        especie_id: parseInt(formData.especie_id),
        raza_id: parseInt(formData.raza_id)
      };

      await mascotaAPI.crearMascota(mascotaData);
      Alert.alert('Éxito', 'Mascota agregada correctamente', [
        { text: 'OK', onPress: () => navigation.goBack({ refresh: true }) }
      ]);
    } catch (error) {
      console.error('Error al crear mascota:', error);
      Alert.alert('Error', 'No se pudo agregar la mascota');
    } finally {
      setLoading(false);
    }
  };

  if (loading && especies.length === 0) {
    return (
      <View style={styles.container}>
        <Header title="Agregar Mascota" />
        <Loader />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Agregar Mascota" />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          <Text style={styles.label}>Nombre *</Text>
          <TextInput
            style={styles.input}
            value={formData.nombre}
            onChangeText={(value) => handleInputChange('nombre', value)}
            placeholder="Nombre de la mascota"
            maxLength={50}
          />

          <Text style={styles.label}>Sexo *</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.sexo}
              onValueChange={(value) => handleInputChange('sexo', value)}
              style={styles.picker}
            >
              <Picker.Item label="Seleccionar sexo" value="" />
              <Picker.Item label="Macho" value="Macho" />
              <Picker.Item label="Hembra" value="Hembra" />
            </Picker>
          </View>

          <Text style={styles.label}>Especie *</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.especie_id}
              onValueChange={(value) => handleInputChange('especie_id', value)}
              style={styles.picker}
            >
              <Picker.Item label="Seleccionar especie" value="" />
              {especies.map((especie) => (
                <Picker.Item
                  key={especie.id}
                  label={especie.nombre}
                  value={especie.id.toString()}
                />
              ))}
            </Picker>
          </View>

          <Text style={styles.label}>Raza *</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.raza_id}
              onValueChange={(value) => handleInputChange('raza_id', value)}
              style={styles.picker}
              enabled={razas.length > 0}
            >
              <Picker.Item label="Seleccionar raza" value="" />
              {razas.map((raza) => (
                <Picker.Item
                  key={raza.id}
                  label={raza.nombre}
                  value={raza.id.toString()}
                />
              ))}
            </Picker>
          </View>

          <Text style={styles.label}>Peso (kg)</Text>
          <TextInput
            style={styles.input}
            value={formData.peso}
            onChangeText={(value) => handleInputChange('peso', value)}
            placeholder="Peso en kilogramos"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Edad (meses)</Text>
          <TextInput
            style={styles.input}
            value={formData.edad}
            onChangeText={(value) => handleInputChange('edad', value)}
            placeholder="Edad en meses"
            keyboardType="numeric"
          />

          <View style={styles.buttonContainer}>
            <Boton
              title="Cancelar"
              onPress={() => navigation.goBack()}
              style={[styles.button, styles.cancelButton]}
              textStyle={styles.cancelButtonText}
            />
            <Boton
              title="Agregar Mascota"
              onPress={handleSubmit}
              style={[styles.button, styles.submitButton]}
              loading={loading}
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
  form: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#007bff',
  },
  cancelButtonText: {
    color: '#007bff',
  },
  submitButton: {
    backgroundColor: '#007bff',
  },
});

export default AgregarMascotaScreen;
