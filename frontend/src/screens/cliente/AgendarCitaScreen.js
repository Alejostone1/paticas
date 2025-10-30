import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Boton from '../../components/Boton';
import Input from '../../components/Input';
import { obtenerMascotasCliente } from '../../api/mascota.api'; // Assuming this exists
import { obtenerTodosServicios } from '../../api/servicio.api'; // Assuming this exists
import { obtenerTodosVeterinarios, obtenerHorariosDisponibles } from '../../api/veterinario.api'; // Assuming this exists
import { crearCita } from '../../api/cita.api'; // This will be created

const AgendarCitaScreen = ({ navigation }) => {
  const [mascotas, setMascotas] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [veterinarios, setVeterinarios] = useState([]);
  const [selectedMascota, setSelectedMascota] = useState(null);
  const [selectedServicio, setSelectedServicio] = useState(null);
  const [selectedVeterinario, setSelectedVeterinario] = useState(null);
  const [fechaCita, setFechaCita] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [horariosDisponibles, setHorariosDisponibles] = useState([]);
  const [selectedHora, setSelectedHora] = useState(null);

  useEffect(() => {
    const cargarDatosIniciales = async () => {
      try {
        const [mascotasRes, serviciosRes, veterinariosRes] = await Promise.all([
          obtenerMascotasCliente(),
          obtenerTodosServicios(),
          obtenerTodosVeterinarios(),
        ]);
        setMascotas(mascotasRes.mascotas);
        setServicios(serviciosRes.servicios);
        setVeterinarios(veterinariosRes.veterinarios);
      } catch (error) {
        Alert.alert('Error', 'No se pudieron cargar los datos iniciales.');
        console.error('Error cargando datos iniciales:', error);
      }
    };
    cargarDatosIniciales();
  }, []);

  useEffect(() => {
    const fetchHorarios = async () => {
      if (selectedVeterinario && fechaCita) {
        try {
          const fechaFormateada = fechaCita.toISOString().split('T')[0];
          const horariosRes = await obtenerHorariosDisponibles(selectedVeterinario, fechaFormateada);
          setHorariosDisponibles(horariosRes.horariosDisponibles);
          setSelectedHora(null); // Reset selected time when date or vet changes
        } catch (error) {
          Alert.alert('Error', 'No se pudieron cargar los horarios disponibles.');
          console.error('Error cargando horarios:', error);
          setHorariosDisponibles([]);
        }
      } else {
        setHorariosDisponibles([]);
      }
    };
    fetchHorarios();
  }, [selectedVeterinario, fechaCita]);

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || fechaCita;
    setShowDatePicker(false);
    setFechaCita(currentDate);
  };

  const handleAgendarCita = async () => {
    if (!selectedMascota || !selectedServicio || !selectedVeterinario || !fechaCita || !selectedHora) {
      Alert.alert('Error', 'Por favor, complete todos los campos.');
      return;
    }

    try {
      const fechaFormateada = fechaCita.toISOString().split('T')[0];
      const citaData = {
        mascota_id: selectedMascota,
        servicio_id: selectedServicio,
        veterinario_id: selectedVeterinario,
        fecha: fechaFormateada,
        hora_inicio: selectedHora,
      };
      await crearCita(citaData);
      Alert.alert('Éxito', 'Cita agendada exitosamente.');
      navigation.goBack(); // Or navigate to a success screen
    } catch (error) {
      Alert.alert('Error', error.response?.data?.mensaje || 'Error al agendar la cita.');
      console.error('Error agendando cita:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agendar Nueva Cita</Text>

      <Picker
        selectedValue={selectedMascota}
        onValueChange={(itemValue) => setSelectedMascota(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Seleccione una mascota" value={null} />
        {mascotas.map((mascota) => (
          <Picker.Item key={mascota.id} label={mascota.nombre} value={mascota.id} />
        ))}
      </Picker>

      <Picker
        selectedValue={selectedServicio}
        onValueChange={(itemValue) => setSelectedServicio(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Seleccione un servicio" value={null} />
        {servicios.map((servicio) => (
          <Picker.Item key={servicio.id} label={servicio.nombre} value={servicio.id} />
        ))}
      </Picker>

      <Picker
        selectedValue={selectedVeterinario}
        onValueChange={(itemValue) => setSelectedVeterinario(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Seleccione un veterinario" value={null} />
        {veterinarios.map((vet) => (
          <Picker.Item key={vet.id_veterinario} label={`${vet.primer_nombre} ${vet.primer_apellido}`} value={vet.id_veterinario} />
        ))}
      </Picker>

      <Input
        placeholder="Fecha de la Cita"
        value={fechaCita.toLocaleDateString()}
        onFocus={() => setShowDatePicker(true)}
      />
      {showDatePicker && (
        <DateTimePicker
          value={fechaCita}
          mode="date"
          display="default"
          onChange={onChangeDate}
          minimumDate={new Date()}
        />
      )}

      {horariosDisponibles.length > 0 && (
        <Picker
          selectedValue={selectedHora}
          onValueChange={(itemValue) => setSelectedHora(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Seleccione una hora" value={null} />
          {horariosDisponibles.map((hora, index) => (
            <Picker.Item key={index} label={hora} value={hora} />
          ))}
        </Picker>
      )}

      <Boton title="Agendar Cita" onPress={handleAgendarCita} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  picker: {
    height: 50,
    width: '100%',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
});

export default AgendarCitaScreen;
