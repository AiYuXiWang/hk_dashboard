/**
 * 日期处理工具
 */

import { format, subDays, startOfDay, endOfDay, parseISO } from 'date-fns';

/**
 * 格式化日期
 */
export const formatDate = (date: string | Date, pattern: string = 'yyyy-MM-dd'): string => {
  return format(typeof date === 'string' ? parseISO(date) : date, pattern);
};

/**
 * 获取日期范围
 */
export const getDateRange = (days: number) => {
  const endDate = new Date();
  const startDate = subDays(endDate, days);
  return {
    startDate: formatDate(startOfDay(startDate)),
    endDate: formatDate(endOfDay(endDate)),
  };
};

/**
 * 获取本月日期范围
 */
export const getCurrentMonthRange = () => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
};

/**
 * 获取上月日期范围
 */
export const getPreviousMonthRange = () => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endDate = new Date(now.getFullYear(), now.getMonth(), 0);
  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
};

/**
 * 获取今年日期范围
 */
export const getCurrentYearRange = () => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), 0, 1);
  const endDate = new Date(now.getFullYear(), 11, 31);
  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
};

/**
 * 获取去年日期范围
 */
export const getPreviousYearRange = () => {
  const now = new Date();
  const startDate = new Date(now.getFullYear() - 1, 0, 1);
  const endDate = new Date(now.getFullYear() - 1, 11, 31);
  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
};

/**
 * 比较两个日期范围内的时间
 */
export const getDateDifference = (startDate: string, endDate: string): number => {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  return Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
};
