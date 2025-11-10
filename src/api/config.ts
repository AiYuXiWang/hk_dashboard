/**
 * API 配置
 */

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  // 车站信息
  STATIONS: '/stations',
  STATION_DETAIL: '/stations/{id}',
  STATION_DASHBOARD: '/stations/{id}/dashboard',

  // 设备信息
  EQUIPMENT_LIST: '/equipment',
  EQUIPMENT_DETAIL: '/equipment/{id}',

  // 能耗数据
  ENERGY_CONSUMPTION_REAL_TIME: '/energy/real-time',
  ENERGY_CONSUMPTION_HISTORICAL: '/energy/historical',
  ENERGY_STATISTICS: '/energy/statistics',

  // 分析数据
  COMPARISON_METRICS: '/analysis/comparison',
  CATEGORY_BREAKDOWN: '/analysis/breakdown',
  TREND_ANALYSIS: '/analysis/trend',
};

export const REQUEST_TIMEOUT = 30000; // 30 seconds
export const RETRY_ATTEMPTS = 3;
export const RETRY_DELAY = 1000; // 1 second
