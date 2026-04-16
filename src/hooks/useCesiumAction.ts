import { useCallback } from 'react';
import { useGlobeStore } from '@/stores/useGlobeStore';
import { Color } from 'cesium';

export const useCesiumAction = () => {
  const { setSelectedAirport, setSelectedFlight, setCameraPosition } = useGlobeStore();
  
  const flyToAirport = useCallback((longitude: number, latitude: number) => {
    setCameraPosition({
      longitude,
      latitude,
      height: 1000000,
    });
  }, [setCameraPosition]);
  
  const flyToFlight = useCallback((longitude: number, latitude: number) => {
    setCameraPosition({
      longitude,
      latitude,
      height: 500000,
    });
  }, [setCameraPosition]);
  
  const highlightEntity = useCallback((color: Color = Color.YELLOW) => {
    return color;
  }, []);
  
  return {
    flyToAirport,
    flyToFlight,
    highlightEntity,
    selectAirport: setSelectedAirport,
    selectFlight: setSelectedFlight,
  };
};
