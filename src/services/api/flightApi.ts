import axios from 'axios';
import type { Flight, Airport } from '@/types';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

const MOCK_AIRPORTS: Airport[] = [
  {
    id: 'peking',
    icao: 'ZBAA',
    iata: 'PEK',
    name: 'Beijing Capital International Airport',
    city: 'Beijing',
    country: 'China',
    latitude: 40.0799,
    longitude: 116.6031,
    altitude: 35,
    timezone: 'Asia/Shanghai',
  },
  {
    id: 'shanghai',
    icao: 'ZSPD',
    iata: 'PVG',
    name: 'Shanghai Pudong International Airport',
    city: 'Shanghai',
    country: 'China',
    latitude: 31.1443,
    longitude: 121.8052,
    altitude: 4,
    timezone: 'Asia/Shanghai',
  },
  {
    id: 'hongkong',
    icao: 'VHHH',
    iata: 'HKG',
    name: 'Hong Kong International Airport',
    city: 'Hong Kong',
    country: 'China',
    latitude: 22.308,
    longitude: 113.9148,
    altitude: 8,
    timezone: 'Asia/Hong_Kong',
  },
  {
    id: 'tokyo',
    icao: 'RJTT',
    iata: 'HND',
    name: 'Tokyo Haneda Airport',
    city: 'Tokyo',
    country: 'Japan',
    latitude: 35.5494,
    longitude: 139.7798,
    altitude: 10,
    timezone: 'Asia/Tokyo',
  },
  {
    id: 'singapore',
    icao: 'WSSS',
    iata: 'SIN',
    name: 'Singapore Changi Airport',
    city: 'Singapore',
    country: 'Singapore',
    latitude: 1.3644,
    longitude: 103.9915,
    altitude: 6,
    timezone: 'Asia/Singapore',
  },
];

const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'FD001',
    callsign: 'FD001',
    aircraft: 'B738',
    origin: MOCK_AIRPORTS[0],
    destination: MOCK_AIRPORTS[1],
    trajectory: [],
    status: 'active',
    departureTime: Date.now() - 3600000,
    arrivalTime: Date.now() + 3600000,
    currentPosition: {
      latitude: 36.5,
      longitude: 119.2,
      altitude: 11000,
      heading: 90,
      groundSpeed: 850,
    },
  },
  {
    id: 'FD002',
    callsign: 'FD002',
    aircraft: 'A320',
    origin: MOCK_AIRPORTS[2],
    destination: MOCK_AIRPORTS[3],
    trajectory: [],
    status: 'active',
    departureTime: Date.now() - 7200000,
    arrivalTime: Date.now() + 1800000,
    currentPosition: {
      latitude: 28.5,
      longitude: 126.8,
      altitude: 10500,
      heading: 45,
      groundSpeed: 820,
    },
  },
  {
    id: 'FD003',
    callsign: 'FD003',
    aircraft: 'B777',
    origin: MOCK_AIRPORTS[0],
    destination: MOCK_AIRPORTS[4],
    trajectory: [],
    status: 'scheduled',
    departureTime: Date.now() + 3600000,
    arrivalTime: Date.now() + 12600000,
    currentPosition: {
      latitude: 40.08,
      longitude: 116.6,
      altitude: 0,
      heading: 180,
      groundSpeed: 0,
    },
  },
  {
    id: 'FD004',
    callsign: 'FD004',
    aircraft: 'A380',
    origin: MOCK_AIRPORTS[3],
    destination: MOCK_AIRPORTS[0],
    trajectory: [],
    status: 'active',
    departureTime: Date.now() - 14400000,
    arrivalTime: Date.now() + 7200000,
    currentPosition: {
      latitude: 52.3,
      longitude: 130.5,
      altitude: 11500,
      heading: 225,
      groundSpeed: 900,
    },
  },
  {
    id: 'FD005',
    callsign: 'FD005',
    aircraft: 'B737',
    origin: MOCK_AIRPORTS[1],
    destination: MOCK_AIRPORTS[2],
    trajectory: [],
    status: 'active',
    departureTime: Date.now() - 5400000,
    arrivalTime: Date.now() + 900000,
    currentPosition: {
      latitude: 26.8,
      longitude: 117.2,
      altitude: 10800,
      heading: 135,
      groundSpeed: 840,
    },
  },
];

export const flightApi = {
  getFlights: async (filters?: any): Promise<Flight[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_FLIGHTS;
  },
  
  getFlightById: async (id: string): Promise<Flight> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const flight = MOCK_FLIGHTS.find(f => f.id === id);
    if (!flight) throw new Error('Flight not found');
    return flight;
  },
  
  getFlightHistory: async (id: string, startTime: number, endTime: number): Promise<Flight> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const flight = MOCK_FLIGHTS.find(f => f.id === id);
    if (!flight) throw new Error('Flight not found');
    return flight;
  },
};

export const airportApi = {
  getAirports: async (): Promise<Airport[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_AIRPORTS;
  },
  
  getAirportByCode: async (code: string): Promise<Airport> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const airport = MOCK_AIRPORTS.find(a => a.icao === code || a.iata === code);
    if (!airport) throw new Error('Airport not found');
    return airport;
  },
  
  searchAirports: async (query: string): Promise<Airport[]> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const lowerQuery = query.toLowerCase();
    return MOCK_AIRPORTS.filter(
      a => a.name.toLowerCase().includes(lowerQuery) ||
           a.city.toLowerCase().includes(lowerQuery) ||
           a.iata.toLowerCase().includes(lowerQuery) ||
           a.icao.toLowerCase().includes(lowerQuery)
    );
  },
};
