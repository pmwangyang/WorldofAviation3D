import { useState } from 'react';
import { useFlights } from '@/hooks/useFlights';
import { useAirports } from '@/hooks/useAirports';
import { useGlobeStore } from '@/stores/useGlobeStore';
import { useCesiumAction } from '@/hooks/useCesiumAction';
import { calculateProgress } from '@/utils/coordinateTransform';
import { formatAircraftType, getStatusColor } from '@/utils/dataFormatters';
import clsx from 'clsx';
import type { Airport } from '@/types';

type TabType = 'flights' | 'airports' | 'stats';

export const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('flights');

  return (
    <div className="sidebar">
      <div className="sidebar__header">
        <div className="sidebar__tabs">
          <button
            className={clsx('sidebar__tab', { 'sidebar__tab--active': activeTab === 'flights' })}
            onClick={() => setActiveTab('flights')}
          >
            Flights
          </button>
          <button
            className={clsx('sidebar__tab', { 'sidebar__tab--active': activeTab === 'airports' })}
            onClick={() => setActiveTab('airports')}
          >
            Airports
          </button>
          <button
            className={clsx('sidebar__tab', { 'sidebar__tab--active': activeTab === 'stats' })}
            onClick={() => setActiveTab('stats')}
          >
            Stats
          </button>
        </div>
      </div>

      <div className="sidebar__content">
        {activeTab === 'flights' && <FlightTab />}
        {activeTab === 'airports' && <AirportTab />}
        {activeTab === 'stats' && <StatsTab />}
      </div>
    </div>
  );
};

const FlightTab: React.FC = () => {
  const { data: flights = [], isLoading, error } = useFlights();
  const { selectedFlight, setSelectedFlight } = useGlobeStore();
  const { flyToFlight } = useCesiumAction();

  if (isLoading) {
    return <div className="loading">Loading flights...</div>;
  }

  if (error) {
    return <div className="error">Error loading flights</div>;
  }

  const handleFlightClick = (flight: any) => {
    setSelectedFlight(flight);
    if (flight.currentPosition) {
      flyToFlight(flight.currentPosition.longitude, flight.currentPosition.latitude);
    }
  };

  return (
    <div className="flight-list">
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
              </div>
              <span className="flight-card__arrow">→</span>
              <div className="flight-card__airport">
                <span className="flight-card__code">
                  {flight.destination?.iata || 'N/A'}
                </span>
              </div>
            </div>
            <div className="flight-card__footer">
              <span>{formatAircraftType(flight.aircraft)}</span>
              <span>{Math.round(calculateProgress(flight.departureTime, flight.arrivalTime) * 100)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AirportTab: React.FC = () => {
  const { data: airports = [], isLoading, error } = useAirports();
  const { selectedAirport, setSelectedAirport } = useGlobeStore();
  const { flyToAirport } = useCesiumAction();

  if (isLoading) {
    return <div className="loading">Loading airports...</div>;
  }

  if (error) {
    return <div className="error">Error loading airports</div>;
  }

  const handleAirportClick = (airport: Airport) => {
    setSelectedAirport(airport);
    flyToAirport(airport.longitude, airport.latitude);
  };

  return (
    <>
      <div className="stats-overview">
        <div className="stat-card stat-card--airports">
          <div className="stat-card__value">{airports.length}</div>
          <div className="stat-card__label">Airports</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value">
            {new Set(airports.map((a: Airport) => a.country)).size}
          </div>
          <div className="stat-card__label">Countries</div>
        </div>
      </div>

      <div className="airport-list">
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
    </>
  );
};

const StatsTab: React.FC = () => {
  const { data: flights = [] } = useFlights();
  const { data: airports = [] } = useAirports();

  const statusCounts = {
    scheduled: flights.filter(f => f.status === 'scheduled').length,
    active: flights.filter(f => f.status === 'active').length,
    landed: flights.filter(f => f.status === 'landed').length,
    cancelled: flights.filter(f => f.status === 'cancelled').length,
  };

  return (
    <div className="stats-panel">
      <div className="stats-section">
        <h3>Flight Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">{flights.length}</span>
            <span className="stat-label">Total Flights</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{statusCounts.active}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{statusCounts.scheduled}</span>
            <span className="stat-label">Scheduled</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{statusCounts.landed}</span>
            <span className="stat-label">Landed</span>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <h3>Airport Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">{airports.length}</span>
            <span className="stat-label">Total Airports</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{new Set(airports.map((a: any) => a.country)).size}</span>
            <span className="stat-label">Countries</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
