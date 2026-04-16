import React from 'react';
import { Entity, PointGraphics, LabelGraphics, PolylineGraphics } from 'resium';
import { Cartesian3, Color, HeightReference, DistanceDisplayCondition, LabelStyle, VerticalOrigin, HorizontalOrigin, Cartesian2 } from 'cesium';
import { useFlights } from '@/hooks/useFlights';
import { useGlobeStore } from '@/stores/useGlobeStore';
import type { Flight } from '@/types';

export const FlightLayer: React.FC = () => {
  const { data: flights = [], isLoading } = useFlights();
  const { visibleLayers, selectedFlight, setSelectedFlight } = useGlobeStore();

  if (!visibleLayers.flights) return null;
  if (isLoading) return null;

  return (
    <>
      {flights.map((flight) => (
        <FlightMarker
          key={flight.id}
          flight={flight}
          isSelected={selectedFlight?.id === flight.id}
          onClick={() => setSelectedFlight(flight)}
          showRoute={visibleLayers.routes}
        />
      ))}
    </>
  );
};

interface FlightMarkerProps {
  flight: Flight;
  isSelected: boolean;
  onClick: () => void;
  showRoute: boolean;
}

const FlightMarker: React.FC<FlightMarkerProps> = ({ flight, isSelected, onClick, showRoute }) => {
  if (!flight.currentPosition) return null;

  const { latitude, longitude, altitude } = flight.currentPosition;
  const position = Cartesian3.fromDegrees(longitude, latitude, altitude + 50000);

  const routePositions = React.useMemo(() => {
    if (!showRoute || !flight.trajectory || flight.trajectory.length === 0) {
      if (flight.origin && flight.destination) {
        return [
          Cartesian3.fromDegrees(flight.origin.longitude, flight.origin.latitude, flight.origin.altitude + 1000),
          Cartesian3.fromDegrees(longitude, latitude, altitude),
          Cartesian3.fromDegrees(flight.destination.longitude, flight.destination.latitude, flight.destination.altitude + 1000),
        ];
      }
      return [];
    }
    return flight.trajectory.map(point =>
      Cartesian3.fromDegrees(point.longitude, point.latitude, point.altitude + 50000)
    );
  }, [showRoute, flight.trajectory, flight.origin, flight.destination, longitude, latitude, altitude]);

  const flightDescription = `
    <div style="font-family: Arial, sans-serif; padding: 10px;">
      <h3 style="margin: 0 0 10px 0; color: #0066FF;">${flight.callsign}</h3>
      <p style="margin: 5px 0;"><strong>航班号:</strong> ${flight.id}</p>
      <p style="margin: 5px 0;"><strong>机型:</strong> ${flight.aircraft}</p>
      <p style="margin: 5px 0;"><strong>起点:</strong> ${flight.origin?.iata || 'N/A'}</p>
      <p style="margin: 5px 0;"><strong>终点:</strong> ${flight.destination?.iata || 'N/A'}</p>
      <p style="margin: 5px 0;"><strong>状态:</strong> ${flight.status}</p>
      ${flight.currentPosition ? `
        <p style="margin: 5px 0;"><strong>高度:</strong> ${Math.round(flight.currentPosition.altitude)}m</p>
        <p style="margin: 5px 0;"><strong>速度:</strong> ${Math.round(flight.currentPosition.groundSpeed)}km/h</p>
      ` : ''}
    </div>
  `;

  return (
    <>
      {showRoute && routePositions.length > 0 && (
        <Entity>
          <PolylineGraphics
            positions={routePositions}
            width={2}
            material={Color.CYAN.withAlpha(0.5)}
            clampToGround={false}
          />
        </Entity>
      )}

      <Entity
        position={position}
        onClick={onClick}
        description={flightDescription}
      >
        <PointGraphics
          pixelSize={isSelected ? 14 : 10}
          color={isSelected ? Color.fromCssColorString('#0066FF') : Color.fromCssColorString('#00D4FF')}
          outlineColor={Color.WHITE}
          outlineWidth={isSelected ? 3 : 2}
          heightReference={HeightReference.RELATIVE_TO_GROUND}
          disableDepthTestDistance={Number.POSITIVE_INFINITY}
        />

        <LabelGraphics
          text={flight.callsign}
          font="14px monospace"
          fillColor={Color.WHITE}
          outlineColor={Color.BLACK}
          outlineWidth={2}
          style={LabelStyle.FILL_AND_OUTLINE}
          verticalOrigin={VerticalOrigin.BOTTOM}
          horizontalOrigin={HorizontalOrigin.CENTER}
          pixelOffset={new Cartesian2(0, -15)}
          disableDepthTestDistance={Number.POSITIVE_INFINITY}
          distanceDisplayCondition={new DistanceDisplayCondition(0, 5000000)}
        />
      </Entity>
    </>
  );
};

export default FlightLayer;
