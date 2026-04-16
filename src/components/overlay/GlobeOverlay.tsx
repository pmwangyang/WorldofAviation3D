import React from 'react';
import { useGlobeStore } from '@/stores/useGlobeStore';

export const GlobeOverlay: React.FC = () => {
  const { visibleLayers, toggleLayer, selectedFlight, selectedAirport } = useGlobeStore();

  return (
    <>
      {/* 右上角控制面板 */}
      <div className="globe-overlay">
        <div className="globe-control">
          <div className="globe-control__title">Layer Controls</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={visibleLayers.flights}
                onChange={() => toggleLayer('flights')}
                style={{ accentColor: '#0066FF' }}
              />
              <span style={{ fontSize: '12px', color: '#B8C5D6' }}>Flights</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={visibleLayers.airports}
                onChange={() => toggleLayer('airports')}
                style={{ accentColor: '#0066FF' }}
              />
              <span style={{ fontSize: '12px', color: '#B8C5D6' }}>Airports</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={visibleLayers.routes}
                onChange={() => toggleLayer('routes')}
                style={{ accentColor: '#0066FF' }}
              />
              <span style={{ fontSize: '12px', color: '#B8C5D6' }}>Routes</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={visibleLayers.terrain}
                onChange={() => toggleLayer('terrain')}
                style={{ accentColor: '#0066FF' }}
              />
              <span style={{ fontSize: '12px', color: '#B8C5D6' }}>Terrain</span>
            </label>
          </div>
        </div>

        {/* 交互提示 */}
        <div className="globe-control">
          <div className="globe-control__title">Controls</div>
          <div style={{ fontSize: '11px', color: '#6B7C93', lineHeight: '1.6', marginTop: '8px' }}>
            <div>• Scroll to zoom</div>
            <div>• Drag to rotate</div>
            <div>• Double-click to locate</div>
            <div>• Click to select</div>
          </div>
        </div>
      </div>

      {/* 左下角坐标显示 */}
      <div className="coordinates-display">
        {selectedFlight && selectedFlight.currentPosition ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div>
              <span style={{ color: '#0066FF', fontWeight: '600' }}>✈ {selectedFlight.callsign}</span>
            </div>
            <div>
              LAT: {selectedFlight.currentPosition.latitude.toFixed(4)}° |
              LON: {selectedFlight.currentPosition.longitude.toFixed(4)}°
            </div>
            <div>
              ALT: {(selectedFlight.currentPosition.altitude / 1000).toFixed(1)} km |
              SPD: {selectedFlight.currentPosition.groundSpeed} km/h
            </div>
          </div>
        ) : selectedAirport ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div>
              <span style={{ color: '#FF6B35', fontWeight: '600' }}>🏢 {selectedAirport.name}</span>
            </div>
            <div>
              LAT: {selectedAirport.latitude.toFixed(4)}° |
              LON: {selectedAirport.longitude.toFixed(4)}°
            </div>
            <div>
              ALT: {selectedAirport.altitude} m |
              {selectedAirport.iata || selectedAirport.icao}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ color: '#00D4FF', fontWeight: '600' }}>3D Aviation Globe</div>
            <div>Real-time Flight Tracking System</div>
          </div>
        )}
      </div>

      {/* 右上角加载状态指示器 */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        padding: '12px 16px',
        background: 'rgba(20, 27, 45, 0.9)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '10px',
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#00E676',
            animation: 'pulse 2s infinite',
          }}></div>
          <span style={{ fontSize: '12px', color: '#B8C5D6', fontWeight: '500' }}>
            Live Tracking Active
          </span>
        </div>
      </div>
    </>
  );
};

export default GlobeOverlay;
