import { useQuery } from '@tanstack/react-query';
import { flightApi } from '@/services/api/flightApi';

export const useFlights = () => {
  return useQuery({
    queryKey: ['flights'],
    queryFn: () => flightApi.getFlights(),
    staleTime: 30000,
    refetchInterval: 60000,
  });
};

export const useFlightDetail = (id: string) => {
  return useQuery({
    queryKey: ['flight', id],
    queryFn: () => flightApi.getFlightById(id),
    enabled: !!id,
  });
};
