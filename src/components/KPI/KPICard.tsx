/**
 * KPI卡片组件
 * 展示关键性能指标
 */

import React from 'react';
import { formatLargeNumber, formatChangeRate, getTrendArrow } from '@/utils/format';
import styles from './KPICard.module.css';

interface KPICardProps {
  title: string;
  value: number;
  unit?: string;
  previousValue?: number;
  trend?: 'up' | 'down' | 'stable';
  icon?: React.ReactNode;
  color?: string;
  onClick?: () => void;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  unit = '',
  previousValue,
  trend,
  icon,
  color = '#1890ff',
  onClick,
}) => {
  const changeRate = previousValue ? (value - previousValue) / previousValue : 0;
  const displayTrend = trend || (changeRate > 0 ? 'up' : changeRate < 0 ? 'down' : 'stable');

  return (
    <div className={styles.card} onClick={onClick} style={{ borderLeftColor: color }}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {icon && <div className={styles.icon}>{icon}</div>}
      </div>

      <div className={styles.value}>
        <span className={styles.number}>{formatLargeNumber(value)}</span>
        {unit && <span className={styles.unit}>{unit}</span>}
      </div>

      {previousValue !== undefined && (
        <div className={`${styles.change} ${styles[displayTrend]}`}>
          <span className={styles.arrow}>{getTrendArrow(changeRate)}</span>
          <span className={styles.rate}>{formatChangeRate(changeRate)}</span>
          <span className={styles.label}>
            {displayTrend === 'up' ? '上升' : displayTrend === 'down' ? '下降' : '稳定'}
          </span>
        </div>
      )}
    </div>
  );
};
