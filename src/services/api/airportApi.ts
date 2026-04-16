import type { Airport } from '@/types';
import { GLOBAL_AIRPORTS } from '@/data/airports';

export const airportApi = {
  getAirports: async (): Promise<Airport[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return GLOBAL_AIRPORTS;
  },
  
  getAirportByCode: async (code: string): Promise<Airport> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const airport = GLOBAL_AIRPORTS.find(
      a => a.icao === code || a.iata === code || a.id === code
    );
    if (!airport) throw new Error('Airport not found');
    return airport;
  },
  
  searchAirports: async (query: string): Promise<Airport[]> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const lowerQuery = query.toLowerCase();
    return GLOBAL_AIRPORTS.filter(
      a => a.name.toLowerCase().includes(lowerQuery) ||
           a.city.toLowerCase().includes(lowerQuery) ||
           a.country.toLowerCase().includes(lowerQuery) ||
           a.iata.toLowerCase().includes(lowerQuery) ||
           a.icao.toLowerCase().includes(lowerQuery)
    );
  },
  
  getAirportsByCountry: async (country: string): Promise<Airport[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return GLOBAL_AIRPORTS.filter(a => 
      a.country.toLowerCase() === country.toLowerCase()
    );
  },
};
