/**
 * 车站数据类型定义
 */

export interface Station {
  id: string;
  name: string;
  line: string;
  location: string;
  area: number; // 面积，单位m²
  commissionDate: string; // 投运日期
  totalEquipment: number; // 总设备数
}

export interface StationEnergyDashboard {
  station: Station;
  totalConsumption: number; // 总能耗，单位kWh
  peakLoad: number; // 峰值负荷，单位kW
  averageLoad: number; // 平均负荷，单位kW
  efficiency: number; // 能效，单位kWh/m²
  costEstimate: number; // 成本估算，单位¥
  co2Emissions: number; // CO2排放，单位kg
}
