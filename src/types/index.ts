export interface Airport {
  id: string;
  icao: string;
  iata: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  altitude: number;
  timezone: string;
}

export interface Airline {
  id: string;
  icao: string;
  iata: string;
  name: string;
  callsign: string;
  country: string;
  logo?: string;
}

export interface TrajectoryPoint {
  latitude: number;
  longitude: number;
  altitude: number;
  timestamp: number;
}

export interface Flight {
  id: string;
  callsign: string;
  aircraft: string;
  origin: Airport;
  destination: Airport;
  trajectory: TrajectoryPoint[];
  status: 'scheduled' | 'active' | 'landed' | 'cancelled';
  departureTime: number;
  arrivalTime: number;
  currentPosition?: {
    latitude: number;
    longitude: number;
    altitude: number;
    heading: number;
    groundSpeed: number;
  };
}

export interface Route {
  id: string;
  origin: Airport;
  destination: Airport;
  distance: number;
  duration: number;
  airline: Airline;
}

export interface FlightFilters {
  origin?: string;
  destination?: string;
  airline?: string;
  status?: Flight['status'];
  dateRange?: [number, number];
}
