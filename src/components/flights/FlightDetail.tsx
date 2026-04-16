import React from 'react';
import { useFlightDetail } from '@/hooks/useFlights';
import { useFlightCalculations, formatFlightTime, formatDuration, calculateProgress } from '@/utils/coordinateTransform';
import { formatAircraftType, formatSpeed, formatAltitude, formatDistance, getStatusColor } from '@/utils/dataFormatters';

interface FlightDetailProps {
  flightId: string;
  onClose?: () => void;
}

export const FlightDetail: React.FC<FlightDetailProps> = ({ flightId, onClose }) => {
  const { data: flight, isLoading, error } = useFlightDetail(flightId);
  const { calculateDistance } = useFlightCalculations();
  
  if (isLoading) return <div className="loading">Loading flight details...</div>;
  if (error) return <div className="error">Error: {error.message}</div>;
  if (!flight) return null;
  
  const distance = calculateDistance(
    flight.origin.latitude,
    flight.origin.longitude,
    flight.destination.latitude,
    flight.destination.longitude
  );
  
  return (
    <div className="flight-detail">
      <div className="flight-detail__header">
        <h2>{flight.callsign}</h2>
        <button onClick={onClose} className="close-button">×</button>
      </div>
      
      <div className="flight-detail__status" style={{ color: getStatusColor(flight.status) }}>
        {flight.status.toUpperCase()}
      </div>
      
      <div className="flight-detail__section">
        <h3>Route Information</h3>
        <div className="flight-detail__route">
          <div className="route-point">
            <span className="route-point__code">{flight.origin.iata || 'N/A'}</span>
            <span className="route-point__name">{flight.origin.name}</span>
            <span className="route-point__time">{formatFlightTime(flight.departureTime)}</span>
          </div>
          <div className="route-line">━━━━━━━━━━━━━━━━━━━━</div>
          <div className="route-point">
            <span className="route-point__code">{flight.destination.iata || 'N/A'}</span>
            <span className="route-point__name">{flight.destination.name}</span>
            <span className="route-point__time">{formatFlightTime(flight.arrivalTime)}</span>
          </div>
        </div>
        <div className="flight-detail__stats">
          <div className="stat">
            <span className="stat__label">Distance</span>
            <span className="stat__value">{formatDistance(distance)}</span>
          </div>
          <div className="stat">
            <span className="stat__label">Duration</span>
            <span className="stat__value">
              {formatDuration(flight.departureTime, flight.arrivalTime)}
            </span>
          </div>
          <div className="stat">
            <span className="stat__label">Progress</span>
            <span className="stat__value">
              {Math.round(calculateProgress(flight.departureTime, flight.arrivalTime) * 100)}%
            </span>
          </div>
        </div>
      </div>
      
      <div className="flight-detail__section">
        <h3>Aircraft Information</h3>
        <div className="flight-detail__info">
          <div className="info-item">
            <span className="info-item__label">Type</span>
            <span className="info-item__value">{formatAircraftType(flight.aircraft)}</span>
          </div>
          {flight.currentPosition && (
            <>
              <div className="info-item">
                <span className="info-item__label">Speed</span>
                <span className="info-item__value">
                  {formatSpeed(flight.currentPosition.groundSpeed)}
                </span>
              </div>
              <div className="info-item">
                <span className="info-item__label">Altitude</span>
                <span className="info-item__value">
                  {formatAltitude(flight.currentPosition.altitude)}
                </span>
              </div>
              <div className="info-item">
                <span className="info-item__label">Heading</span>
                <span className="info-item__value">
                  {Math.round(flight.currentPosition.heading)}°
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlightDetail;
