/**
 * 能耗时间序列图表
 * 展示历史数据曲线分析
 */

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { EnergyConsumption } from '@/types/equipment';
import styles from './Charts.module.css';

interface EnergyTimeSeriesChartProps {
  data: EnergyConsumption[];
  title?: string;
  height?: number;
}

export const EnergyTimeSeriesChart: React.FC<EnergyTimeSeriesChartProps> = ({
  data,
  title = '能耗时间序列',
  height = 400,
}) => {
  // 聚合数据按时间戳
  const aggregatedData = Array.from(
    data.reduce((acc, item) => {
      const existing = acc.get(item.timestamp) || {
        time: new Date(item.timestamp).toLocaleTimeString('zh-CN'),
        timestamp: item.timestamp,
      };
      existing[item.equipmentName] = (existing[item.equipmentName] || 0) + item.energy;
      acc.set(item.timestamp, existing);
      return acc;
    }, new Map())
  ).map(([, value]) => value);

  const colors = [
    '#1890ff',
    '#52c41a',
    '#faad14',
    '#f5222d',
    '#13c2c2',
    '#722ed1',
  ];

  return (
    <div className={styles.chartContainer}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={aggregatedData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
            stroke="rgba(0, 0, 0, 0.45)"
          />
          <YAxis
            tick={{ fontSize: 12 }}
            stroke="rgba(0, 0, 0, 0.45)"
            label={{ value: '能耗 (kWh)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
            formatter={(value) => `${Number(value).toFixed(2)} kWh`}
          />
          <Legend />
          {aggregatedData.length > 0 &&
            Object.keys(aggregatedData[0])
              .filter((key) => key !== 'time' && key !== 'timestamp')
              .map((key, index) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={colors[index % colors.length]}
                  dot={false}
                  strokeWidth={2}
                  isAnimationActive={true}
                />
              ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
