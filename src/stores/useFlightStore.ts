import { create } from 'zustand';
import type { Flight, FlightFilters } from '@/types';

interface FlightState {
  flights: Flight[];
  setFlights: (flights: Flight[]) => void;
  
  filters: FlightFilters;
  setFilters: (filters: FlightFilters) => void;
  clearFilters: () => void;
  
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  
  error: string | null;
  setError: (error: string | null) => void;
  
  timeRange: [number, number];
  setTimeRange: (range: [number, number]) => void;
  
  realTimeEnabled: boolean;
  toggleRealTime: () => void;
}

export const useFlightStore = create<FlightState>((set) => ({
  flights: [],
  setFlights: (flights) => set({ flights }),
  
  filters: {},
  setFilters: (filters) => set({ filters }),
  clearFilters: () => set({ filters: {} }),
  
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  
  error: null,
  setError: (error) => set({ error }),
  
  timeRange: [Date.now() - 86400000, Date.now()],
  setTimeRange: (range) => set({ timeRange: range }),
  
  realTimeEnabled: true,
  toggleRealTime: () => set((state) => ({ realTimeEnabled: !state.realTimeEnabled })),
}));
