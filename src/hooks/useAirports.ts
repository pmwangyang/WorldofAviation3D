import { useQuery } from '@tanstack/react-query';
import { airportApi } from '@/services/api/airportApi';

export const useAirports = () => {
  return useQuery({
    queryKey: ['airports'],
    queryFn: airportApi.getAirports,
    staleTime: Infinity,
  });
};

export const useAirportDetail = (code: string) => {
  return useQuery({
    queryKey: ['airport', code],
    queryFn: () => airportApi.getAirportByCode(code),
    enabled: !!code,
  });
};
