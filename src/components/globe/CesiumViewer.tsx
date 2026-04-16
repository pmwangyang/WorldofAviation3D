import { useEffect, useRef } from 'react';
import { Viewer } from 'resium';
import * as Cesium from 'cesium';
import { useGlobeStore } from '@/stores/useGlobeStore';

const localImageryProvider = new Cesium.UrlTemplateImageryProvider({
  url: '/tiles/{z}/{x}/{y}.png',
  minimumLevel: 1,
  maximumLevel: 8,
  credit: '',
});

const ellipsoidTerrainProvider = new Cesium.EllipsoidTerrainProvider();

export const CesiumViewer: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { selectedAirport, selectedFlight } = useGlobeStore();
  const viewerRef = useRef<any>(null);
  const creditContainerRef = useRef<HTMLDivElement>(document.createElement('div'));
  const isInitialized = useRef(false);

  useEffect(() => {
    creditContainerRef.current.style.display = 'none';
  }, []);

  useEffect(() => {
    if (viewerRef.current?.cesiumElement && !isInitialized.current) {
      const viewer = viewerRef.current.cesiumElement;
      isInitialized.current = true;

      const creditBar = viewer.creditDisplay?.creditContainer;
      if (creditBar) {
        (creditBar as HTMLElement).style.display = 'none';
      }

      while (viewer.imageryLayers.length > 0) {
        viewer.imageryLayers.remove(viewer.imageryLayers.get(0));
      }

      viewer.imageryLayers.addImageryProvider(localImageryProvider);
      viewer.terrainProvider = ellipsoidTerrainProvider;

      viewer.scene.globe.enableLighting = false;
      viewer.scene.globe.showGroundAtmosphere = false;
      viewer.scene.globe.showWaterEffect = false;

      if (viewer.scene.requestRenderMode !== undefined) {
        viewer.scene.requestRenderMode = true;
      }
    }
  }, []);

  useEffect(() => {
    if (selectedAirport && viewerRef.current) {
      const viewer = viewerRef.current.cesiumElement;
      if (viewer) {
        viewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(
            selectedAirport.longitude,
            selectedAirport.latitude,
            500000
          ),
          duration: 2,
        });
      }
    }
  }, [selectedAirport]);

  useEffect(() => {
    if (selectedFlight && selectedFlight.currentPosition && !selectedAirport && viewerRef.current) {
      const viewer = viewerRef.current.cesiumElement;
      if (viewer) {
        viewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(
            selectedFlight.currentPosition.longitude,
            selectedFlight.currentPosition.latitude,
            200000
          ),
          duration: 2,
        });
      }
    }
  }, [selectedFlight, selectedAirport]);

  return (
    <Viewer
      ref={viewerRef}
      timeline={false}
      animation={false}
      fullscreenButton={false}
      vrButton={false}
      homeButton={true}
      sceneModePicker={false}
      navigationHelpButton={false}
      geocoder={false}
      baseLayerPicker={false}
      skyBox={false}
      skyAtmosphere={false}
      infoBox={false}
      selectionIndicator={false}
      requestRenderMode={true}
      terrainProvider={ellipsoidTerrainProvider}
      imageryProvider={localImageryProvider}
      style={{ background: '#1a1a2e' }}
      creditContainer={creditContainerRef.current}
      creditViewport={creditContainerRef.current}
    >
      {children}
    </Viewer>
  );
};

export default CesiumViewer;