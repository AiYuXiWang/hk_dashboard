/**
 * 设备工具函数
 */

import type { EquipmentType } from '@/types/equipment';

export const EQUIPMENT_TYPE_LABELS: Record<EquipmentType, string> = {
  chiller: '冷机',
  cooling_pump: '冷冻水泵',
  condenser_pump: '冷却水泵',
  cooling_tower: '冷却塔',
  fan: '风机',
};

export const EQUIPMENT_TYPE_COLORS: Record<EquipmentType, string> = {
  chiller: '#1890ff',
  cooling_pump: '#13c2c2',
  condenser_pump: '#52c41a',
  cooling_tower: '#faad14',
  fan: '#f5222d',
};

export const EQUIPMENT_TYPE_ICONS: Record<EquipmentType, string> = {
  chiller: '❄️',
  cooling_pump: '💧',
  condenser_pump: '💦',
  cooling_tower: '🌊',
  fan: '💨',
};

/**
 * 获取设备类型标签
 */
export const getEquipmentTypeLabel = (type: EquipmentType): string => {
  return EQUIPMENT_TYPE_LABELS[type] || type;
};

/**
 * 获取设备类型颜色
 */
export const getEquipmentTypeColor = (type: EquipmentType): string => {
  return EQUIPMENT_TYPE_COLORS[type] || '#1890ff';
};

/**
 * 获取设备状态标签
 */
export const getEquipmentStatusLabel = (status: string): string => {
  const statusMap: Record<string, string> = {
    normal: '正常',
    warning: '警告',
    error: '错误',
    offline: '离线',
  };
  return statusMap[status] || status;
};

/**
 * 获取设备状态颜色
 */
export const getEquipmentStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    normal: '#52c41a',
    warning: '#faad14',
    error: '#f5222d',
    offline: '#d9d9d9',
  };
  return colorMap[status] || '#d9d9d9';
};
