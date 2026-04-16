import { useFlights } from '@/hooks/useFlights';
import { useGlobeStore } from '@/stores/useGlobeStore';
import { useCesiumAction } from '@/hooks/useCesiumAction';
import { formatFlightTime, calculateProgress } from '@/utils/coordinateTransform';
import { formatAircraftType, getStatusColor } from '@/utils/dataFormatters';
import clsx from 'clsx';

export const FlightList: React.FC = () => {
  const { data: flights = [], isLoading, error } = useFlights();
  const { selectedFlight, setSelectedFlight } = useGlobeStore();
  const { flyToFlight } = useCesiumAction();

  if (isLoading) return <div className="loading">Loading flights...</div>;
  if (error) return <div className="error">Error: {error.message}</div>;

  const handleFlightClick = (flight: any) => {
    setSelectedFlight(flight);
    if (flight.currentPosition) {
      flyToFlight(flight.currentPosition.longitude, flight.currentPosition.latitude);
    }
  };

  return (
    <div className="flight-list">
      <h2>Active Flights</h2>
      <div className="flight-list__count">{flights.length} flights</div>
      
      <div className="flight-list__items">
        {flights.map((flight) => (
          <div
            key={flight.id}
            className={clsx('flight-card', {
              'flight-card--selected': selectedFlight?.id === flight.id,
            })}
            onClick={() => handleFlightClick(flight)}
          >
            <div className="flight-card__header">
              <span className="flight-card__callsign">{flight.callsign}</span>
              <span 
                className="flight-card__status"
                style={{ color: getStatusColor(flight.status) }}
              >
                {flight.status}
              </span>
            </div>
            
            <div className="flight-card__route">
              <div className="flight-card__airport">
                <span className="flight-card__code">
                  {flight.origin?.iata || 'N/A'}
                </span>
                <span className="flight-card__time">
                  {formatFlightTime(flight.departureTime)}
                </span>
              </div>
              <div className="flight-card__arrow">→</div>
              <div className="flight-card__airport">
                <span className="flight-card__code">
                  {flight.destination?.iata || 'N/A'}
                </span>
                <span className="flight-card__time">
                  {formatFlightTime(flight.arrivalTime)}
                </span>
              </div>
            </div>
            
            <div className="flight-card__details">
              <div className="flight-card__aircraft">
                {formatAircraftType(flight.aircraft)}
              </div>
              <div className="flight-card__progress">
                Progress: {Math.round(calculateProgress(flight.departureTime, flight.arrivalTime) * 100)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightList;
