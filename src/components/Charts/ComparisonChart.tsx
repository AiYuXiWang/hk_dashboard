/**
 * 同环比对比图表
 * 展示年同比和月同比数据
 */

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import styles from './Charts.module.css';

interface ComparisonChartProps {
  data: Array<{
    name: string;
    current: number;
    previous: number;
  }>;
  title?: string;
  height?: number;
  xAxisLabel?: string;
  yAxisLabel?: string;
}

export const ComparisonChart: React.FC<ComparisonChartProps> = ({
  data,
  title = '同环比对比',
  height = 400,
  xAxisLabel = '时间段',
  yAxisLabel = '能耗 (kWh)',
}) => {
  return (
    <div className={styles.chartContainer}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12 }}
            stroke="rgba(0, 0, 0, 0.45)"
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            tick={{ fontSize: 12 }}
            stroke="rgba(0, 0, 0, 0.45)"
            label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }}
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
          <Bar dataKey="current" fill="#1890ff" name="当期" radius={[8, 8, 0, 0]} />
          <Bar dataKey="previous" fill="#52c41a" name="对比期" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
