/**
 * 分析数据 API
 * 包括同环比分析、分类分项占比等
 */

import axios from './client';
import { API_ENDPOINTS } from './config';
import type { CategoryBreakdown, YearOnYearComparison, MonthOnMonthComparison } from '@/types/equipment';
import type { ApiResponse } from '@/types/api';

/**
 * 获取同比数据
 */
export const getYearOnYearComparison = async (
  stationId: string,
  currentDate: string,
  equipmentType?: string
): Promise<YearOnYearComparison> => {
  const response = await axios.get<any, ApiResponse<YearOnYearComparison>>(
    `${API_ENDPOINTS.COMPARISON_METRICS}/year-on-year`,
    {
      params: { stationId, currentDate, equipmentType },
    }
  );
  return response.data;
};

/**
 * 获取环比数据
 */
export const getMonthOnMonthComparison = async (
  stationId: string,
  currentDate: string,
  equipmentType?: string
): Promise<MonthOnMonthComparison> => {
  const response = await axios.get<any, ApiResponse<MonthOnMonthComparison>>(
    `${API_ENDPOINTS.COMPARISON_METRICS}/month-on-month`,
    {
      params: { stationId, currentDate, equipmentType },
    }
  );
  return response.data;
};

/**
 * 获取分类分项占比数据
 */
export const getCategoryBreakdown = async (
  stationId: string,
  startDate: string,
  endDate: string
): Promise<CategoryBreakdown[]> => {
  const response = await axios.get<any, ApiResponse<CategoryBreakdown[]>>(
    API_ENDPOINTS.CATEGORY_BREAKDOWN,
    {
      params: { stationId, startDate, endDate },
    }
  );
  return response.data;
};

/**
 * 获取趋势分析数据
 */
export const getTrendAnalysis = async (
  stationId: string,
  startDate: string,
  endDate: string,
  granularity: 'daily' | 'weekly' | 'monthly' = 'daily'
): Promise<Array<{ date: string; value: number; trend: string }>> => {
  const response = await axios.get<
    any,
    ApiResponse<Array<{ date: string; value: number; trend: string }>>
  >(API_ENDPOINTS.TREND_ANALYSIS, {
    params: { stationId, startDate, endDate, granularity },
  });
  return response.data;
};
