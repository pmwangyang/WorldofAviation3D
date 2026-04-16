import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useFlights } from '@/hooks/useFlights';
import type { EChartsOption } from 'echarts';

export const FlightStatistics: React.FC = () => {
  const { data: flights = [] } = useFlights();
  
  const statusDistribution = React.useMemo(() => {
    const counts = {
      scheduled: 0,
      active: 0,
      landed: 0,
      cancelled: 0,
    };
    
    flights.forEach(flight => {
      if (counts[flight.status] !== undefined) {
        counts[flight.status]++;
      }
    });
    
    return counts;
  }, [flights]);
  
  const chartOption: EChartsOption = {
    title: {
      text: 'Flight Status Distribution',
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
    },
    legend: {
      bottom: 10,
      left: 'center',
    },
    series: [
      {
        type: 'pie',
        radius: '65%',
        data: [
          { value: statusDistribution.scheduled, name: 'Scheduled', itemStyle: { color: '#3498db' } },
          { value: statusDistribution.active, name: 'Active', itemStyle: { color: '#2ecc71' } },
          { value: statusDistribution.landed, name: 'Landed', itemStyle: { color: '#95a5a6' } },
          { value: statusDistribution.cancelled, name: 'Cancelled', itemStyle: { color: '#e74c3c' } },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };
  
  return (
    <div className="flight-statistics">
      <ReactECharts option={chartOption} style={{ height: '400px', width: '100%' }} />
    </div>
  );
};

export default FlightStatistics;
