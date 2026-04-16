import { useCallback } from 'react';
import type { Flight } from '@/types';
import dayjs from 'dayjs';

export const useFlightCalculations = () => {
  const calculateDistance = useCallback((lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }, []);
  
  const estimateArrivalTime = useCallback((flight: Flight): number => {
    const now = Date.now();
    const progress = (now - flight.departureTime) / (flight.arrivalTime - flight.departureTime);
    const remaining = (1 - progress) * (flight.arrivalTime - flight.departureTime);
    return now + remaining;
  }, []);
  
  return {
    calculateDistance,
    estimateArrivalTime,
  };
};

export const formatFlightTime = (timestamp: number): string => {
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm');
};

export const formatDuration = (startTime: number, endTime: number): string => {
  const duration = dayjs(endTime).diff(dayjs(startTime), 'hour', true);
  const hours = Math.floor(duration);
  const minutes = Math.round((duration - hours) * 60);
  return `${hours}h ${minutes}m`;
};

export const calculateProgress = (departureTime: number, arrivalTime: number): number => {
  const now = Date.now();
  const total = arrivalTime - departureTime;
  const elapsed = now - departureTime;
  return Math.min(Math.max(elapsed / total, 0), 1);
};
