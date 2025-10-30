import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { colors, typography } from '../styles/globalStyles';

const CardVeterinario = ({ veterinario, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Image
          source={require('../assets/veterinarios/default.png')}
          style={styles.avatar}
        />
        <View style={styles.info}>
          <Text style={styles.nombre}>
            {veterinario.nombre} {veterinario.apellido}
          </Text>
          <Text style={styles.email}>{veterinario.email}</Text>
        </View>
      </View>

      {veterinario.descripcion_perfil && (
        <Text style={styles.descripcion} numberOfLines={2}>
          {veterinario.descripcion_perfil}
        </Text>
      )}

      <View style={styles.footer}>
        <Text style={styles.telefono}>{veterinario.telefono}</Text>
        <Text style={styles.direccion} numberOfLines={1}>
          {veterinario.direccion}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  nombre: {
    fontSize: typography.fontSize.large,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  email: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
  },
  descripcion: {
    fontSize: typography.fontSize.medium,
    color: colors.text,
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
  },
  telefono: {
    fontSize: typography.fontSize.small,
    color: colors.primary,
    marginBottom: 4,
  },
  direccion: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
  },
});

export default CardVeterinario;
