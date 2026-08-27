import React, { useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useCameraPermissions } from 'expo-camera';

import useLocationTracker from '../hooks/useLocationTracker';
import PermissionRequest from '../components/PermissionRequest';
import LoadingState from '../components/LoadingState';
import CameraCapture from '../components/CameraCapture';
import PhotoPreview from '../components/PhotoPreview';

/**
 * Tela responsável por orquestrar os dois recursos de hardware pedidos na
 * atividade:
 *  1) localização atual do usuário (expo-location)
 *  2) captura de foto pela câmera (expo-camera)
 * e por exibir as coordenadas sobrepostas à imagem capturada.
 */
export default function LocationCameraScreen() {
  const {
    location,
    permissionStatus: locationPermissionStatus,
    servicesEnabled,
    isLoading: isLoadingLocation,
    retry: retryLocation,
  } = useLocationTracker();

  const [cameraPermission, requestCameraPermission] = useCameraPermissions();

  const cameraRef = useRef(null);
  const [photoUri, setPhotoUri] = useState(null);
  // Congela a localização exibida na foto no instante da captura, para que
  // ela não fique se atualizando depois que a foto já foi tirada.
  const [capturedLocation, setCapturedLocation] = useState(null);

  const handleCapture = async () => {
    if (!cameraRef.current) {
      return;
    }
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
      setPhotoUri(photo.uri);
      setCapturedLocation(location);
    } catch (error) {
      Alert.alert('Erro ao capturar foto', 'Tente novamente.');
    }
  };

  const handleRetake = () => {
    setPhotoUri(null);
    setCapturedLocation(null);
  };

  // --- Tratamento de hardware desativado: GPS/serviço de localização desligado ---
  if (!isLoadingLocation && !servicesEnabled) {
    return (
      <PermissionRequest
        title="Localização desativada"
        description="Ative o GPS (serviço de localização) do seu aparelho para continuar."
        buttonLabel="Já ativei, tentar novamente"
        onPress={retryLocation}
      />
    );
  }

  // --- Permissão de localização negada pelo usuário ---
  if (!isLoadingLocation && locationPermissionStatus === 'denied') {
    return (
      <PermissionRequest
        title="Permissão de localização necessária"
        description="Precisamos da sua localização para exibir as coordenadas na foto."
        buttonLabel="Conceder permissão"
        onPress={retryLocation}
      />
    );
  }

  // --- Aguardando resposta inicial de localização e/ou de permissão de câmera ---
  if (isLoadingLocation || !cameraPermission) {
    return <LoadingState message="Obtendo sua localização..." />;
  }

  // --- Permissão de câmera negada pelo usuário ---
  if (!cameraPermission.granted) {
    return (
      <PermissionRequest
        title="Permissão de câmera necessária"
        description="Precisamos da sua permissão para abrir a câmera e tirar a foto do local."
        buttonLabel="Conceder permissão"
        onPress={requestCameraPermission}
      />
    );
  }

  return (
    <View style={styles.container}>
      {photoUri ? (
        <PhotoPreview photoUri={photoUri} location={capturedLocation} onRetake={handleRetake} />
      ) : (
        <CameraCapture cameraRef={cameraRef} location={location} onCapture={handleCapture} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
