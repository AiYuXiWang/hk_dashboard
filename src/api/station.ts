/**
 * 车站数据 API
 */

import axios from './client';
import { API_ENDPOINTS } from './config';
import type { Station, StationEnergyDashboard } from '@/types/station';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

/**
 * 获取所有车站列表
 */
export const getStations = async (): Promise<Station[]> => {
  const response = await axios.get<any, ApiResponse<Station[]>>(API_ENDPOINTS.STATIONS);
  return response.data;
};

/**
 * 获取车站详情
 */
export const getStationDetail = async (stationId: string): Promise<Station> => {
  const response = await axios.get<any, ApiResponse<Station>>(
    API_ENDPOINTS.STATION_DETAIL.replace('{id}', stationId)
  );
  return response.data;
};

/**
 * 获取车站能源驾驶舱数据
 */
export const getStationDashboard = async (
  stationId: string
): Promise<StationEnergyDashboard> => {
  const response = await axios.get<any, ApiResponse<StationEnergyDashboard>>(
    API_ENDPOINTS.STATION_DASHBOARD.replace('{id}', stationId)
  );
  return response.data;
};
