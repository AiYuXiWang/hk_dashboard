/**
 * API 响应类型定义
 */

export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  pageNo: number;
  pageSize: number;
}

export interface QueryParams {
  startDate: string;
  endDate: string;
  stationId?: string;
  equipmentId?: string;
  equipmentType?: string;
  pageNo?: number;
  pageSize?: number;
}

export interface TimeSeriesData {
  timestamp: string;
  value: number;
}

export interface ChartDataPoint {
  time: string;
  [key: string]: string | number;
}
