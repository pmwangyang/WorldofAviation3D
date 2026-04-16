import React from 'react';
import { useGlobeStore } from '@/stores/useGlobeStore';

export const AirportDetail: React.FC = () => {
  const { selectedAirport, setSelectedAirport } = useGlobeStore();

  if (!selectedAirport) return null;

  return (
    <div style={{
      position: 'absolute',
      top: '80px',
      right: '10px',
      width: '320px',
      background: 'rgba(26, 35, 50, 0.95)',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      color: '#fff',
      zIndex: 1000,
      maxHeight: 'calc(100vh - 100px)',
      overflow: 'auto',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '16px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        paddingBottom: '12px',
      }}>
        <div>
          <h2 style={{
            margin: 0,
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#FF6B35',
          }}>
            {selectedAirport.name}
          </h2>
          <div style={{
            fontSize: '12px',
            color: '#B8C5D6',
            marginTop: '4px',
          }}>
            {selectedAirport.city}, {selectedAirport.country}
          </div>
        </div>
        <button
          onClick={() => setSelectedAirport(null)}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: '#fff',
            fontSize: '20px',
            cursor: 'pointer',
            padding: '4px 10px',
            borderRadius: '4px',
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>

      {/* Codes */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px',
        marginBottom: '16px',
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '12px',
          borderRadius: '8px',
        }}>
          <div style={{ fontSize: '11px', color: '#6B7C93', marginBottom: '4px' }}>
            ICAO Code
          </div>
          <div style={{ fontSize: '16px', fontWeight: 'bold', fontFamily: 'monospace' }}>
            {selectedAirport.icao}
          </div>
        </div>
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '12px',
          borderRadius: '8px',
        }}>
          <div style={{ fontSize: '11px', color: '#6B7C93', marginBottom: '4px' }}>
            IATA Code
          </div>
          <div style={{ fontSize: '16px', fontWeight: 'bold', fontFamily: 'monospace' }}>
            {selectedAirport.iata}
          </div>
        </div>
      </div>

      {/* Details */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '11px', color: '#6B7C93', marginBottom: '4px' }}>
            Location
          </div>
          <div style={{ fontSize: '13px' }}>
            📍 {selectedAirport.city}, {selectedAirport.country}
          </div>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '11px', color: '#6B7C93', marginBottom: '4px' }}>
            Coordinates
          </div>
          <div style={{ 
            fontSize: '12px', 
            fontFamily: 'monospace',
            background: 'rgba(255, 255, 255, 0.05)',
            padding: '8px',
            borderRadius: '4px',
          }}>
            {selectedAirport.latitude.toFixed(4)}°N, {selectedAirport.longitude.toFixed(4)}°E
          </div>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '11px', color: '#6B7C93', marginBottom: '4px' }}>
            Altitude
          </div>
          <div style={{ fontSize: '13px' }}>
            ⬆ {selectedAirport.altitude}m above sea level
          </div>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '11px', color: '#6B7C93', marginBottom: '4px' }}>
            Timezone
          </div>
          <div style={{ fontSize: '13px' }}>
            🌍 {selectedAirport.timezone}
          </div>
        </div>
      </div>

      {/* Stats placeholder */}
      <div style={{
        background: 'rgba(0, 102, 255, 0.1)',
        padding: '12px',
        borderRadius: '8px',
        fontSize: '12px',
        color: '#0066FF',
        textAlign: 'center',
      }}>
        📊 Airport statistics coming soon
      </div>

      {/* Footer hint */}
      <div style={{
        marginTop: '16px',
        padding: '10px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '6px',
        fontSize: '11px',
        color: '#6B7C93',
        textAlign: 'center',
      }}>
        Click on another airport to view details
      </div>
    </div>
  );
};

export default AirportDetail;
