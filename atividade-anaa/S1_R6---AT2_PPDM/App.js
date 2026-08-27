import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import LocationCameraScreen from './src/screens/LocationCameraScreen';

/**
 * Ponto de entrada do app. Toda a lógica de câmera/localização fica em
 * src/, App.js apenas monta a tela principal.
 */
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <LocationCameraScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
