/**
 * 数据格式化工具
 */

/**
 * 格式化能耗数值，单位kWh
 */
export const formatEnergy = (value: number, decimals: number = 2): string => {
  return value.toFixed(decimals);
};

/**
 * 格式化功率，单位kW
 */
export const formatPower = (value: number, decimals: number = 2): string => {
  return value.toFixed(decimals);
};

/**
 * 格式化百分比
 */
export const formatPercentage = (value: number, decimals: number = 2): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

/**
 * 格式化货币
 */
export const formatCurrency = (value: number, currency: string = 'CNY'): string => {
  const formatter = new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency,
  });
  return formatter.format(value);
};

/**
 * 格式化大数值 (显示单位)
 */
export const formatLargeNumber = (value: number, decimals: number = 2): string => {
  if (value >= 1e9) return `${(value / 1e9).toFixed(decimals)}B`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(decimals)}M`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(decimals)}K`;
  return value.toFixed(decimals);
};

/**
 * 格式化整数，添加千位分隔符
 */
export const formatInteger = (value: number): string => {
  return new Intl.NumberFormat('zh-CN').format(Math.round(value));
};

/**
 * 格式化变化率
 */
export const formatChangeRate = (changeRate: number): string => {
  const rate = (changeRate * 100).toFixed(2);
  const sign = changeRate > 0 ? '+' : '';
  return `${sign}${rate}%`;
};

/**
 * 获取变化趋势箭头
 */
export const getTrendArrow = (changeRate: number): string => {
  if (changeRate > 0) return '↑';
  if (changeRate < 0) return '↓';
  return '→';
};

/**
 * 获取趋势类名
 */
export const getTrendClass = (changeRate: number): string => {
  if (changeRate > 0) return 'trend-up';
  if (changeRate < 0) return 'trend-down';
  return 'trend-stable';
};
