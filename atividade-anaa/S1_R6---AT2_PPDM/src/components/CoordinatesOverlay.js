import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { formatLatitude, formatLongitude, formatTimestamp } from '../utils/formatCoordinates';

/**
 * Caixa semitransparente sobreposta à câmera/foto exibindo latitude,
 * longitude e o horário da leitura. Usado tanto no preview ao vivo da
 * câmera quanto na foto já capturada.
 */
export default function CoordinatesOverlay({ location }) {
  if (!location) {
    return (
      <View style={styles.overlay} pointerEvents="none">
        <Text style={styles.text}>Localização indisponível</Text>
      </View>
    );
  }

  const { latitude, longitude } = location.coords;

  return (
    <View style={styles.overlay} pointerEvents="none">
      <Text style={styles.text}>Lat: {formatLatitude(latitude)}</Text>
      <Text style={styles.text}>Long: {formatLongitude(longitude)}</Text>
      <Text style={styles.timestamp}>{formatTimestamp(location.timestamp)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  timestamp: {
    color: '#E5E7EB',
    fontSize: 11,
    marginTop: 4,
  },
});
