/**
 * 能耗数据存储
 */

import { create } from 'zustand';
import type {
  EnergyConsumption,
  EnergyStatistics,
  CategoryBreakdown,
  YearOnYearComparison,
  MonthOnMonthComparison,
} from '@/types/equipment';

interface EnergyState {
  // 实时数据
  realtimeConsumption: EnergyConsumption[];
  loading: boolean;
  error: string | null;

  // 历史数据
  historicalData: EnergyConsumption[];
  statistics: EnergyStatistics | null;

  // 分析数据
  categoryBreakdown: CategoryBreakdown[];
  yoyComparison: YearOnYearComparison | null;
  momComparison: MonthOnMonthComparison | null;

  // 时间范围
  selectedPeriod: {
    startDate: string;
    endDate: string;
  };

  // Actions
  setRealtimeConsumption: (data: EnergyConsumption[]) => void;
  setHistoricalData: (data: EnergyConsumption[]) => void;
  setStatistics: (stats: EnergyStatistics) => void;
  setCategoryBreakdown: (data: CategoryBreakdown[]) => void;
  setYoyComparison: (data: YearOnYearComparison) => void;
  setMomComparison: (data: MonthOnMonthComparison) => void;
  setSelectedPeriod: (startDate: string, endDate: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  realtimeConsumption: [],
  loading: false,
  error: null,
  historicalData: [],
  statistics: null,
  categoryBreakdown: [],
  yoyComparison: null,
  momComparison: null,
  selectedPeriod: {
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  },
};

export const useEnergyStore = create<EnergyState>((set) => ({
  ...initialState,

  setRealtimeConsumption: (data) => set({ realtimeConsumption: data }),
  setHistoricalData: (data) => set({ historicalData: data }),
  setStatistics: (stats) => set({ statistics: stats }),
  setCategoryBreakdown: (data) => set({ categoryBreakdown: data }),
  setYoyComparison: (data) => set({ yoyComparison: data }),
  setMomComparison: (data) => set({ momComparison: data }),
  setSelectedPeriod: (startDate, endDate) =>
    set({ selectedPeriod: { startDate, endDate } }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}));
