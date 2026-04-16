import type { Airport } from '@/types';

// 简化版全球主要机场数据（仅包含核心字段）
export const OFFLINE_AIRPORTS: Airport[] = [
  // 亚洲
  { id: 'ZBAA', icao: 'ZBAA', iata: 'PEK', name: 'Beijing Capital', city: 'Beijing', country: 'China', latitude: 40.0799, longitude: 116.6031, altitude: 35, timezone: 'Asia/Shanghai' },
  { id: 'ZSPD', icao: 'ZSPD', iata: 'PVG', name: 'Shanghai Pudong', city: 'Shanghai', country: 'China', latitude: 31.1443, longitude: 121.8052, altitude: 4, timezone: 'Asia/Shanghai' },
  { id: 'VHHH', icao: 'VHHH', iata: 'HKG', name: 'Hong Kong Intl', city: 'Hong Kong', country: 'China', latitude: 22.308, longitude: 113.9148, altitude: 8, timezone: 'Asia/Hong_Kong' },
  { id: 'RJTT', icao: 'RJTT', iata: 'HND', name: 'Tokyo Haneda', city: 'Tokyo', country: 'Japan', latitude: 35.5494, longitude: 139.7798, altitude: 10, timezone: 'Asia/Tokyo' },
  { id: 'WSSS', icao: 'WSSS', iata: 'SIN', name: 'Singapore Changi', city: 'Singapore', country: 'Singapore', latitude: 1.3644, longitude: 103.9915, altitude: 6, timezone: 'Asia/Singapore' },
  
  // 北美
  { id: 'KJFK', icao: 'KJFK', iata: 'JFK', name: 'JFK International', city: 'New York', country: 'United States', latitude: 40.6413, longitude: -73.7781, altitude: 4, timezone: 'America/New_York' },
  { id: 'KLAX', icao: 'KLAX', iata: 'LAX', name: 'Los Angeles Intl', city: 'Los Angeles', country: 'United States', latitude: 33.9416, longitude: -118.4085, altitude: 38, timezone: 'America/Los_Angeles' },
  { id: 'KORD', icao: 'KORD', iata: 'ORD', name: "O'Hare International", city: 'Chicago', country: 'United States', latitude: 41.9742, longitude: -87.9073, altitude: 204, timezone: 'America/Chicago' },
  
  // 欧洲
  { id: 'EGLL', icao: 'EGLL', iata: 'LHR', name: 'London Heathrow', city: 'London', country: 'United Kingdom', latitude: 51.47, longitude: -0.4543, altitude: 25, timezone: 'Europe/London' },
  { id: 'LFPG', icao: 'LFPG', iata: 'CDG', name: 'Charles de Gaulle', city: 'Paris', country: 'France', latitude: 49.0097, longitude: 2.5479, altitude: 119, timezone: 'Europe/Paris' },
  { id: 'EDDF', icao: 'EDDF', iata: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany', latitude: 50.0379, longitude: 8.5622, altitude: 111, timezone: 'Europe/Berlin' },
  
  // 大洋洲
  { id: 'YSSY', icao: 'YSSY', iata: 'SYD', name: 'Sydney Kingsford Smith', city: 'Sydney', country: 'Australia', latitude: -33.9399, longitude: 151.1753, altitude: 6, timezone: 'Australia/Sydney' },
];

export default OFFLINE_AIRPORTS;
