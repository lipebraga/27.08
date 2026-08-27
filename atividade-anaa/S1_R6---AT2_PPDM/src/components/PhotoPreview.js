import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CoordinatesOverlay from './CoordinatesOverlay';

/**
 * Exibe a foto que acabou de ser capturada, com a caixa de coordenadas
 * sobreposta e a opção de tirar uma nova foto.
 */
export default function PhotoPreview({ photoUri, location, onRetake }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: photoUri }} style={styles.image} resizeMode="contain" />
      <CoordinatesOverlay location={location} />

      <TouchableOpacity style={styles.retakeButton} onPress={onRetake} activeOpacity={0.8}>
        <Text style={styles.retakeText}>Tirar outra foto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  image: {
    flex: 1,
    width: '100%',
  },
  retakeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(220, 38, 38, 0.9)',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  retakeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
