import React from 'react';
import { Entity } from 'resium';
import { Cartesian3, Color, LabelStyle, VerticalOrigin, HorizontalOrigin, Cartesian2 } from 'cesium';
import { useAirports } from '@/hooks/useAirports';
import { useGlobeStore } from '@/stores/useGlobeStore';
import type { Airport } from '@/types';

export const AirportLayer: React.FC = () => {
  const { data: airports = [] } = useAirports();
  const { visibleLayers, selectedAirport, setSelectedAirport } = useGlobeStore();
  
  if (!visibleLayers.airports) return null;
  
  return (
    <>
      {airports.map((airport) => (
        <AirportMarker
          key={airport.id}
          airport={airport}
          isSelected={selectedAirport?.id === airport.id}
          onClick={() => setSelectedAirport(airport)}
        />
      ))}
    </>
  );
};

interface AirportMarkerProps {
  airport: Airport;
  isSelected: boolean;
  onClick: () => void;
}

const AirportMarker: React.FC<AirportMarkerProps> = ({ airport, isSelected, onClick }) => {
  const position = Cartesian3.fromDegrees(airport.longitude, airport.latitude, 0);
  
  const airportDescription = `
    <div style="font-family: Arial, sans-serif; padding: 15px; max-width: 300px;">
      <h2 style="margin: 0 0 10px 0; color: #FF6B35; font-size: 16px;">
        ${airport.name}
      </h2>
      
      <div style="margin: 10px 0; padding: 10px; background: #f5f5f5; border-radius: 5px;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
          <div>
            <strong style="color: #666; font-size: 11px;">ICAO</strong>
            <div style="font-size: 14px; font-weight: bold;">${airport.icao}</div>
          </div>
          <div>
            <strong style="color: #666; font-size: 11px;">IATA</strong>
            <div style="font-size: 14px; font-weight: bold;">${airport.iata}</div>
          </div>
        </div>
      </div>
      
      <div style="margin: 10px 0;">
        <div style="margin: 5px 0;">
          <strong style="color: #666; font-size: 11px;">Location</strong>
          <div style="font-size: 13px;">${airport.city}, ${airport.country}</div>
        </div>
        
        <div style="margin: 5px 0;">
          <strong style="color: #666; font-size: 11px;">Coordinates</strong>
          <div style="font-size: 12px; font-family: monospace;">
            ${airport.latitude.toFixed(4)}°N, ${airport.longitude.toFixed(4)}°E
          </div>
        </div>
        
        <div style="margin: 5px 0;">
          <strong style="color: #666; font-size: 11px;">Altitude</strong>
          <div style="font-size: 13px;">${airport.altitude}m above sea level</div>
        </div>
        
        <div style="margin: 5px 0;">
          <strong style="color: #666; font-size: 11px;">Timezone</strong>
          <div style="font-size: 13px;">${airport.timezone}</div>
        </div>
      </div>
      
      <div style="margin-top: 10px; padding: 8px; background: #e3f2fd; border-radius: 5px; font-size: 11px; color: #1976d2;">
        Click for more details
      </div>
    </div>
  `;
  
  return (
    <Entity
      position={position}
      onClick={onClick}
      point={{
        pixelSize: isSelected ? 18 : 12,
        color: isSelected ? Color.RED : Color.YELLOW,
        outlineColor: Color.BLACK,
        outlineWidth: isSelected ? 3 : 2,
        heightReference: 0,
      }}
      label={{
        text: airport.iata || airport.icao,
        font: isSelected ? 'bold 14px sans-serif' : '12px sans-serif',
        fillColor: isSelected ? Color.YELLOW : Color.WHITE,
        outlineColor: Color.BLACK,
        outlineWidth: 2,
        style: LabelStyle.FILL_AND_OUTLINE,
        verticalOrigin: VerticalOrigin.BOTTOM,
        horizontalOrigin: HorizontalOrigin.CENTER,
        pixelOffset: new Cartesian2(0, -15),
        translucencyByDistance: new Cartesian2(1000000, 0, 5000000, 1),
      }}
      description={airportDescription}
    />
  );
};

export default AirportLayer;
