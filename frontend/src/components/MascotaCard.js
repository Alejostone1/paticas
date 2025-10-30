import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const MascotaCard = ({ mascota, onPress, showCliente = false }) => {
  const getSexoIcon = (sexo) => {
    return sexo === 'Macho' ? '♂️' : '♀️';
  };

  const getEspecieIcon = (especie) => {
    const icons = {
      'Perro': '🐕',
      'Gato': '🐱',
      'Conejo': '🐰',
      'Pájaro': '🐦',
      'Pez': '🐠',
      'Otro': '🐾'
    };
    return icons[especie] || '🐾';
  };

  const calcularEdad = (edadMeses) => {
    if (!edadMeses) return 'Edad no especificada';
    const años = Math.floor(edadMeses / 12);
    const meses = edadMeses % 12;
    if (años === 0) {
      return `${meses} ${meses === 1 ? 'mes' : 'meses'}`;
    } else if (meses === 0) {
      return `${años} ${años === 1 ? 'año' : 'años'}`;
    } else {
      return `${años} ${años === 1 ? 'año' : 'años'} y ${meses} ${meses === 1 ? 'mes' : 'meses'}`;
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardContent}>
        <View style={styles.iconContainer}>
          <Text style={styles.especieIcon}>{getEspecieIcon(mascota.especie)}</Text>
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.nombre}>{mascota.nombre}</Text>
            <Text style={styles.sexoIcon}>{getSexoIcon(mascota.sexo)}</Text>
          </View>

          <Text style={styles.raza}>{mascota.raza}</Text>
          <Text style={styles.especie}>{mascota.especie}</Text>

          {showCliente && mascota.nombre_cliente && (
            <Text style={styles.cliente}>Cliente: {mascota.nombre_cliente}</Text>
          )}

          <View style={styles.detallesRow}>
            {mascota.edad && (
              <Text style={styles.detalle}>Edad: {calcularEdad(mascota.edad)}</Text>
            )}
            {mascota.peso && (
              <Text style={styles.detalle}>Peso: {mascota.peso} kg</Text>
            )}
          </View>
        </View>

        <View style={styles.arrowContainer}>
          <Text style={styles.arrow}>›</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f8ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  especieIcon: {
    fontSize: 30,
  },
  infoContainer: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  sexoIcon: {
    fontSize: 16,
    marginLeft: 8,
  },
  raza: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  especie: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  cliente: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: '500',
    marginBottom: 8,
  },
  detallesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detalle: {
    fontSize: 12,
    color: '#888',
  },
  arrowContainer: {
    marginLeft: 16,
  },
  arrow: {
    fontSize: 24,
    color: '#ccc',
  },
});

export default MascotaCard;
