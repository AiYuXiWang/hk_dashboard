/**
 * 设备类型定义
 * 地铁环控节能系统中的各类HVAC设备
 */

export enum EquipmentType {
  // 冷源设备
  CHILLER = 'chiller', // 冷机
  COOLING_PUMP = 'cooling_pump', // 冷冻水泵
  CONDENSER_PUMP = 'condenser_pump', // 冷却水泵
  COOLING_TOWER = 'cooling_tower', // 冷却塔
  // 输配设备
  FAN = 'fan', // 风机
}

export interface Equipment {
  id: string;
  stationId: string;
  name: string;
  type: EquipmentType;
  location: string;
  model: string;
  installDate: string;
  status: 'normal' | 'warning' | 'error' | 'offline';
  ratedPower: number; // 额定功率，单位kW
  currentPower?: number; // 当前功率，单位kW
  runningHours?: number; // 运行时长，单位小时
}

export interface EnergyConsumption {
  equipmentId: string;
  equipmentName: string;
  equipmentType: EquipmentType;
  timestamp: string;
  power: number; // 瞬时功率，单位kW
  energy: number; // 能耗，单位kWh
  efficiency?: number; // 效率，单位%
  temperature?: number; // 温度，单位°C
  flowRate?: number; // 流量，单位L/s
}

export interface HistoricalEnergyData {
  date: string;
  total: number;
  byEquipment: Record<string, number>;
  byType: Record<EquipmentType, number>;
}

export interface ComparisonMetrics {
  current: number;
  previous: number;
  change: number; // 变化量
  changeRate: number; // 变化率，%
}

export interface YearOnYearComparison {
  currentYear: number;
  previousYear: number;
  changeRate: number; // %
}

export interface MonthOnMonthComparison {
  currentMonth: number;
  previousMonth: number;
  changeRate: number; // %
}

export interface CategoryBreakdown {
  category: string;
  equipmentType: EquipmentType;
  value: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
}

export interface EnergyStatistics {
  period: {
    startDate: string;
    endDate: string;
  };
  total: number;
  average: number;
  peak: number;
  peakTime: string;
  minimum: number;
  minimumTime: string;
  yearOnYear: YearOnYearComparison;
  monthOnMonth: MonthOnMonthComparison;
  categoryBreakdown: CategoryBreakdown[];
}
