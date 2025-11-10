/**
 * 设备数据 API
 */

import axios from './client';
import { API_ENDPOINTS } from './config';
import type { Equipment } from '@/types/equipment';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

/**
 * 获取设备列表
 */
export const getEquipmentList = async (
  stationId: string,
  pageNo: number = 1,
  pageSize: number = 50
): Promise<PaginatedResponse<Equipment>> => {
  const response = await axios.get<any, ApiResponse<PaginatedResponse<Equipment>>>(
    API_ENDPOINTS.EQUIPMENT_LIST,
    {
      params: { stationId, pageNo, pageSize },
    }
  );
  return response.data;
};

/**
 * 获取设备详情
 */
export const getEquipmentDetail = async (equipmentId: string): Promise<Equipment> => {
  const response = await axios.get<any, ApiResponse<Equipment>>(
    API_ENDPOINTS.EQUIPMENT_DETAIL.replace('{id}', equipmentId)
  );
  return response.data;
};
