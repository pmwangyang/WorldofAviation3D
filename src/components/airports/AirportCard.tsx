import { useAirports } from '@/hooks/useAirports';
import { useGlobeStore } from '@/stores/useGlobeStore';
import { useCesiumAction } from '@/hooks/useCesiumAction';
import clsx from 'clsx';
import type { Airport } from '@/types';

export const AirportList: React.FC = () => {
  const { data: airports = [], isLoading } = useAirports();
  const { selectedAirport, setSelectedAirport } = useGlobeStore();
  const { flyToAirport } = useCesiumAction();
  
  if (isLoading) return <div className="loading">Loading airports...</div>;

  const handleAirportClick = (airport: Airport) => {
    setSelectedAirport(airport);
    flyToAirport(airport.longitude, airport.latitude);
  };

  return (
    <div className="airport-list">
      <h2>Major Airports</h2>
      <div className="airport-list__count">{airports.length} airports</div>

      <div className="airport-list__items">
        {airports.map((airport: Airport) => (
          <div
            key={airport.id}
            className={clsx('airport-card', {
              'airport-card--selected': selectedAirport?.id === airport.id,
            })}
            onClick={() => handleAirportClick(airport)}
          >
            <div className="airport-card__code">
              {airport.iata || airport.icao}
            </div>
            <div className="airport-card__info">
              <div className="airport-card__name">{airport.name}</div>
              <div className="airport-card__location">
                {airport.city}, {airport.country}
              </div>
            </div>
            <div className="airport-card__altitude">
              {airport.altitude}m
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AirportList;
