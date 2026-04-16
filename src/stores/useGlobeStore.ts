import { create } from 'zustand';
import type { Airport, Flight } from '@/types';

interface GlobeState {
  // 视图模式
  viewMode: '3d' | '2d';
  setViewMode: (mode: '3d' | '2d') => void;

  // 选中实体
  selectedAirport: Airport | null;
  setSelectedAirport: (airport: Airport | null) => void;

  selectedFlight: Flight | null;
  setSelectedFlight: (flight: Flight | null) => void;

  // 相机位置
  cameraPosition: {
    longitude: number;
    latitude: number;
    height: number;
  };
  setCameraPosition: (position: { longitude: number; latitude: number; height: number }) => void;

  // 飞行定位
  isFlying: boolean;
  setIsFlying: (flying: boolean) => void;

  // 可见图层
  visibleLayers: {
    flights: boolean;
    airports: boolean;
    routes: boolean;
    terrain: boolean;
    clouds: boolean;
  };
  toggleLayer: (layer: keyof GlobeState['visibleLayers']) => void;

  // 搜索功能
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // 筛选功能
  filters: {
    flightStatus?: Flight['status'];
    airline?: string;
    originCountry?: string;
  };
  setFilters: (filters: GlobeState['filters']) => void;

  // 统计信息
  stats: {
    totalFlights: number;
    activeFlights: number;
    totalAirports: number;
    totalCountries: number;
  };
  updateStats: (stats: Partial<GlobeState['stats']>) => void;
}

export const useGlobeStore = create<GlobeState>((set) => ({
  // 视图模式
  viewMode: '3d',
  setViewMode: (mode) => set({ viewMode: mode }),

  // 选中实体
  selectedAirport: null,
  setSelectedAirport: (airport) => set({ selectedAirport: airport }),

  selectedFlight: null,
  setSelectedFlight: (flight) => set({ selectedFlight: flight }),

  // 相机位置 - 默认视角（中国区域）
  cameraPosition: {
    longitude: 116.4,
    latitude: 39.9,
    height: 20000000,
  },
  setCameraPosition: (position) => set({ cameraPosition: position }),

  // 飞行定位状态
  isFlying: false,
  setIsFlying: (flying) => set({ isFlying: flying }),

  // 可见图层 - 默认全部显示
  visibleLayers: {
    flights: true,
    airports: true,
    routes: true,
    terrain: true,
    clouds: false,
  },
  toggleLayer: (layer) => set((state) => ({
    visibleLayers: {
      ...state.visibleLayers,
      [layer]: !state.visibleLayers[layer],
    }
  })),

  // 搜索功能
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),

  // 筛选功能
  filters: {},
  setFilters: (filters) => set({ filters }),

  // 统计信息
  stats: {
    totalFlights: 0,
    activeFlights: 0,
    totalAirports: 0,
    totalCountries: 0,
  },
  updateStats: (stats) => set((state) => ({
    stats: { ...state.stats, ...stats }
  })),
}));
