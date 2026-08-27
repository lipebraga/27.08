import { useCallback, useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';

// Intervalos usados no monitoramento contínuo da localização.
// Valores moderados para equilibrar precisão e consumo de bateria.
const WATCH_TIME_INTERVAL_MS = 5000; // atualiza no máximo a cada 5s
const WATCH_DISTANCE_INTERVAL_M = 10; // ou quando o usuário andar 10m

/**
 * Hook responsável por toda a lógica de acesso ao hardware de localização:
 * - verifica se o GPS/serviço de localização do aparelho está ligado
 * - solicita a permissão de localização em tempo de execução
 * - obtém a posição atual e depois monitora atualizações
 * - remove o listener (subscription) ao desmontar, evitando vazamento de memória
 */
export default function useLocationTracker() {
  const [location, setLocation] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState(null); // 'granted' | 'denied' | null
  const [servicesEnabled, setServicesEnabled] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Guarda a subscription do watchPositionAsync para poder remover no cleanup
  const subscriptionRef = useRef(null);

  const stopWatching = useCallback(() => {
    if (subscriptionRef.current) {
      subscriptionRef.current.remove();
      subscriptionRef.current = null;
    }
  }, []);

  const startWatching = useCallback(async () => {
    stopWatching();
    try {
      subscriptionRef.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: WATCH_TIME_INTERVAL_MS,
          distanceInterval: WATCH_DISTANCE_INTERVAL_M,
        },
        (updatedLocation) => setLocation(updatedLocation)
      );
    } catch (error) {
      setErrorMessage('Não foi possível monitorar sua localização em tempo real.');
    }
  }, [stopWatching]);

  const initializeLocation = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    // 1. Verifica se o hardware/serviço de localização está ativo (GPS desligado, por exemplo)
    const isEnabled = await Location.hasServicesEnabledAsync();
    setServicesEnabled(isEnabled);
    if (!isEnabled) {
      setIsLoading(false);
      return;
    }

    // 2. Solicita permissão em tempo de execução (Runtime Permission)
    const { status } = await Location.requestForegroundPermissionsAsync();
    setPermissionStatus(status);
    if (status !== 'granted') {
      setIsLoading(false);
      return;
    }

    // 3. Obtém a localização atual e inicia o monitoramento contínuo
    try {
      const currentPosition = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation(currentPosition);
      await startWatching();
    } catch (error) {
      setErrorMessage('Não foi possível obter sua localização atual.');
    } finally {
      setIsLoading(false);
    }
  }, [startWatching]);

  useEffect(() => {
    initializeLocation();

    // Cleanup: remove o listener de localização ao desmontar o componente
    return () => {
      stopWatching();
    };
  }, [initializeLocation, stopWatching]);

  return {
    location,
    permissionStatus,
    servicesEnabled,
    errorMessage,
    isLoading,
    retry: initializeLocation,
  };
}
