import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Boton from './Boton';

const EmptyState = ({ message, buttonTitle, onButtonPress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>
      {buttonTitle && onButtonPress && (
        <Boton
          title={buttonTitle}
          onPress={onButtonPress}
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    marginTop: 20,
  }
});

export default EmptyState;