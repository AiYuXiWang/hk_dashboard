/**
 * 车站数据存储
 */

import { create } from 'zustand';
import type { Station, StationEnergyDashboard } from '@/types/station';

interface StationState {
  stations: Station[];
  selectedStation: Station | null;
  dashboard: StationEnergyDashboard | null;
  loading: boolean;
  error: string | null;

  setStations: (stations: Station[]) => void;
  setSelectedStation: (station: Station | null) => void;
  setDashboard: (dashboard: StationEnergyDashboard | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const initialState = {
  stations: [],
  selectedStation: null,
  dashboard: null,
  loading: false,
  error: null,
};

export const useStationStore = create<StationState>((set) => ({
  ...initialState,

  setStations: (stations) => set({ stations }),
  setSelectedStation: (station) => set({ selectedStation: station }),
  setDashboard: (dashboard) => set({ dashboard }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
