import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CameraView } from 'expo-camera';
import CoordinatesOverlay from './CoordinatesOverlay';

/**
 * Exibe o preview ao vivo da câmera, com as coordenadas atuais sobrepostas
 * e o botão de captura de foto.
 */
export default function CameraCapture({ cameraRef, location, onCapture, facing = 'back' }) {
  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing}>
        <CoordinatesOverlay location={location} />

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.captureButton} onPress={onCapture} activeOpacity={0.7}>
            <View style={styles.captureInnerCircle} />
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  camera: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  actionRow: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  captureButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInnerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
  },
});
