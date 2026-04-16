import type { Airport, Flight, Airline } from '@/types';

export const formatAirportDisplay = (airport: Airport): string => {
  return `${airport.iata || airport.icao} - ${airport.name}, ${airport.city}`;
};

export const formatFlightDisplay = (flight: Flight): string => {
  const origin = flight.origin?.iata || flight.origin?.icao || 'N/A';
  const destination = flight.destination?.iata || flight.destination?.icao || 'N/A';
  return `${flight.callsign} (${origin} → ${destination})`;
};

export const formatAircraftType = (aircraft: string): string => {
  const typeMap: Record<string, string> = {
    'B738': 'Boeing 737-800',
    'B777': 'Boeing 777',
    'A320': 'Airbus A320',
    'A380': 'Airbus A380',
  };
  return typeMap[aircraft] || aircraft;
};

export const formatSpeed = (speed: number): string => {
  return `${Math.round(speed)} km/h`;
};

export const formatAltitude = (altitude: number): string => {
  return `${Math.round(altitude)} m`;
};

export const formatDistance = (distance: number): string => {
  if (distance >= 1000) {
    return `${(distance / 1000).toFixed(1)} km`;
  }
  return `${Math.round(distance)} m`;
};

export const getStatusColor = (status: Flight['status']): string => {
  const colors: Record<Flight['status'], string> = {
    scheduled: '#3498db',
    active: '#2ecc71',
    landed: '#95a5a6',
    cancelled: '#e74c3c',
  };
  return colors[status];
};

export const getAirlineDisplayName = (airline: Airline): string => {
  return airline.name || airline.callsign || airline.icao;
};
