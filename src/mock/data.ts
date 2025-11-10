/**
 * Mock数据 - 用于开发和演示
 */

import type {
  Station,
  StationEnergyDashboard,
  Equipment,
  EnergyConsumption,
  EnergyStatistics,
  CategoryBreakdown,
  YearOnYearComparison,
  MonthOnMonthComparison,
} from '@/types';
import { EquipmentType } from '@/types/equipment';

// Mock车站数据
export const mockStations: Station[] = [
  {
    id: 'station-001',
    name: '人民广场站',
    line: '1号线',
    location: '市中心',
    area: 5000,
    commissionDate: '2010-01-15',
    totalEquipment: 12,
  },
  {
    id: 'station-002',
    name: '火车站',
    line: '2号线',
    location: '北城区',
    area: 6500,
    commissionDate: '2012-06-20',
    totalEquipment: 15,
  },
  {
    id: 'station-003',
    name: '新城广场站',
    line: '3号线',
    location: '东部新区',
    area: 7200,
    commissionDate: '2018-09-01',
    totalEquipment: 18,
  },
];

// Mock车站能源仪表板
export const mockDashboard: StationEnergyDashboard = {
  station: mockStations[0],
  totalConsumption: 45680.5,
  peakLoad: 520.3,
  averageLoad: 285.6,
  efficiency: 9.14,
  costEstimate: 183472,
  co2Emissions: 27408.3,
};

// Mock设备数据
export const mockEquipment: Equipment[] = [
  {
    id: 'eq-001',
    stationId: 'station-001',
    name: '冷机01',
    type: EquipmentType.CHILLER,
    location: '冷冻机房',
    model: 'TRANE CenTraVac',
    installDate: '2010-01-01',
    status: 'normal',
    ratedPower: 450,
    currentPower: 380,
    runningHours: 120580,
  },
  {
    id: 'eq-002',
    stationId: 'station-001',
    name: '冷冻水泵01',
    type: EquipmentType.COOLING_PUMP,
    location: '冷冻机房',
    model: 'KSB 80/200',
    installDate: '2010-01-01',
    status: 'normal',
    ratedPower: 45,
    currentPower: 38,
    runningHours: 125600,
  },
  {
    id: 'eq-003',
    stationId: 'station-001',
    name: '冷却水泵01',
    type: EquipmentType.CONDENSER_PUMP,
    location: '冷却塔房',
    model: 'Grundfos D65',
    installDate: '2010-01-01',
    status: 'normal',
    ratedPower: 37,
    currentPower: 32,
    runningHours: 124320,
  },
  {
    id: 'eq-004',
    stationId: 'station-001',
    name: '冷却塔01',
    type: EquipmentType.COOLING_TOWER,
    location: '屋顶冷却塔',
    model: 'BAC FXV',
    installDate: '2010-02-01',
    status: 'normal',
    ratedPower: 55,
    currentPower: 48,
    runningHours: 115900,
  },
  {
    id: 'eq-005',
    stationId: 'station-001',
    name: '风机01',
    type: EquipmentType.FAN,
    location: '车站主风道',
    model: 'ABB IE3',
    installDate: '2010-01-01',
    status: 'normal',
    ratedPower: 75,
    currentPower: 62,
    runningHours: 128900,
  },
  {
    id: 'eq-006',
    stationId: 'station-001',
    name: '风机02',
    type: EquipmentType.FAN,
    location: '事故通风道',
    model: 'ABB IE3',
    installDate: '2010-06-01',
    status: 'normal',
    ratedPower: 75,
    currentPower: 28,
    runningHours: 98640,
  },
];

// Mock能耗数据
export const generateMockEnergyData = (): EnergyConsumption[] => {
  const data: EnergyConsumption[] = [];
  const now = new Date();

  mockEquipment.forEach((eq) => {
    for (let i = 0; i < 24; i++) {
      const timestamp = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000);
      const baseEnergy = Math.random() * 20 + 10;
      
      data.push({
        equipmentId: eq.id,
        equipmentName: eq.name,
        equipmentType: eq.type,
        timestamp: timestamp.toISOString(),
        power: eq.currentPower! + (Math.random() - 0.5) * 20,
        energy: baseEnergy + Math.random() * 5,
        efficiency: 0.8 + Math.random() * 0.15,
        temperature: 18 + Math.random() * 4,
        flowRate: 5 + Math.random() * 2,
      });
    }
  });

  return data;
};

// Mock能耗统计
export const mockStatistics: EnergyStatistics = {
  period: {
    startDate: '2024-01-01',
    endDate: '2024-01-31',
  },
  total: 45680.5,
  average: 1473.6,
  peak: 3450.8,
  peakTime: '2024-01-15 14:30:00',
  minimum: 890.2,
  minimumTime: '2024-01-08 02:15:00',
  yearOnYear: {
    currentYear: 45680.5,
    previousYear: 42350.3,
    changeRate: 0.078,
  },
  monthOnMonth: {
    currentMonth: 45680.5,
    previousMonth: 43250.2,
    changeRate: 0.056,
  },
  categoryBreakdown: [
    {
      category: '冷机',
      equipmentType: EquipmentType.CHILLER,
      value: 15200,
      percentage: 0.333,
      trend: 'stable',
    },
    {
      category: '冷冻水泵',
      equipmentType: EquipmentType.COOLING_PUMP,
      value: 8500,
      percentage: 0.186,
      trend: 'down',
    },
    {
      category: '冷却水泵',
      equipmentType: EquipmentType.CONDENSER_PUMP,
      value: 7200,
      percentage: 0.158,
      trend: 'stable',
    },
    {
      category: '冷却塔',
      equipmentType: EquipmentType.COOLING_TOWER,
      value: 5800,
      percentage: 0.127,
      trend: 'up',
    },
    {
      category: '风机',
      equipmentType: EquipmentType.FAN,
      value: 8980,
      percentage: 0.197,
      trend: 'stable',
    },
  ],
};

// Mock年同比
export const mockYearOnYearComparison: YearOnYearComparison = {
  currentYear: 45680.5,
  previousYear: 42350.3,
  changeRate: 0.078,
};

// Mock月环比
export const mockMonthOnMonthComparison: MonthOnMonthComparison = {
  currentMonth: 45680.5,
  previousMonth: 43250.2,
  changeRate: 0.056,
};

// Mock分类分项
export const mockCategoryBreakdown: CategoryBreakdown[] = [
  {
    category: '冷机',
    equipmentType: EquipmentType.CHILLER,
    value: 15200,
    percentage: 0.333,
    trend: 'stable',
  },
  {
    category: '冷冻水泵',
    equipmentType: EquipmentType.COOLING_PUMP,
    value: 8500,
    percentage: 0.186,
    trend: 'down',
  },
  {
    category: '冷却水泵',
    equipmentType: EquipmentType.CONDENSER_PUMP,
    value: 7200,
    percentage: 0.158,
    trend: 'stable',
  },
  {
    category: '冷却塔',
    equipmentType: EquipmentType.COOLING_TOWER,
    value: 5800,
    percentage: 0.127,
    trend: 'up',
  },
  {
    category: '风机',
    equipmentType: EquipmentType.FAN,
    value: 8980,
    percentage: 0.197,
    trend: 'stable',
  },
];
