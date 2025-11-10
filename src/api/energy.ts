/**
 * 能耗数据 API
 */

import axios from './client';
import { API_ENDPOINTS } from './config';
import type {
  EnergyConsumption,
  HistoricalEnergyData,
  EnergyStatistics,
} from '@/types/equipment';
import type { ApiResponse, PaginatedResponse, QueryParams, TimeSeriesData } from '@/types/api';

/**
 * 获取实时能耗数据
 */
export const getRealtimeEnergyConsumption = async (
  stationId: string
): Promise<EnergyConsumption[]> => {
  const response = await axios.get<any, ApiResponse<EnergyConsumption[]>>(
    API_ENDPOINTS.ENERGY_CONSUMPTION_REAL_TIME,
    {
      params: { stationId },
    }
  );
  return response.data;
};

/**
 * 获取历史能耗数据
 */
export const getHistoricalEnergyData = async (
  params: QueryParams
): Promise<PaginatedResponse<EnergyConsumption>> => {
  const response = await axios.get<any, ApiResponse<PaginatedResponse<EnergyConsumption>>>(
    API_ENDPOINTS.ENERGY_CONSUMPTION_HISTORICAL,
    { params }
  );
  return response.data;
};

/**
 * 获取能耗统计数据
 */
export const getEnergyStatistics = async (
  stationId: string,
  startDate: string,
  endDate: string
): Promise<EnergyStatistics> => {
  const response = await axios.get<any, ApiResponse<EnergyStatistics>>(
    API_ENDPOINTS.ENERGY_STATISTICS,
    {
      params: { stationId, startDate, endDate },
    }
  );
  return response.data;
};

/**
 * 获取能耗时间序列数据
 */
export const getEnergyTimeSeries = async (
  stationId: string,
  startDate: string,
  endDate: string,
  interval: 'hour' | 'day' | 'week' | 'month' = 'day'
): Promise<TimeSeriesData[]> => {
  const response = await axios.get<any, ApiResponse<TimeSeriesData[]>>(
    `${API_ENDPOINTS.ENERGY_CONSUMPTION_HISTORICAL}/timeseries`,
    {
      params: { stationId, startDate, endDate, interval },
    }
  );
  return response.data;
};

/**
 * 获取设备分类能耗数据
 */
export const getEnergyByEquipmentType = async (
  stationId: string,
  startDate: string,
  endDate: string
): Promise<Record<string, number>> => {
  const response = await axios.get<
    any,
    ApiResponse<Record<string, number>>
  >(`${API_ENDPOINTS.ENERGY_CONSUMPTION_HISTORICAL}/by-type`, {
    params: { stationId, startDate, endDate },
  });
  return response.data;
};

/**
 * 获取单个设备的能耗数据
 */
export const getEquipmentEnergyData = async (
  equipmentId: string,
  startDate: string,
  endDate: string
): Promise<EnergyConsumption[]> => {
  const response = await axios.get<any, ApiResponse<EnergyConsumption[]>>(
    `${API_ENDPOINTS.EQUIPMENT_DETAIL.replace('{id}', equipmentId)}/energy`,
    {
      params: { startDate, endDate },
    }
  );
  return response.data;
};
