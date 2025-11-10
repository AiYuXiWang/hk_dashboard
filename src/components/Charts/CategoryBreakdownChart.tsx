/**
 * 分类分项占比图表
 * 显示各设备类型的能耗占比
 */

import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { CategoryBreakdown } from '@/types/equipment';
import { EQUIPMENT_TYPE_COLORS } from '@/utils/equipment';
import styles from './Charts.module.css';

interface CategoryBreakdownChartProps {
  data: CategoryBreakdown[];
  title?: string;
  height?: number;
}

export const CategoryBreakdownChart: React.FC<CategoryBreakdownChartProps> = ({
  data,
  title = '分类分项占比',
  height = 400,
}) => {
  const chartData = data.map((item) => ({
    name: item.category,
    value: item.value,
    percentage: (item.percentage * 100).toFixed(2),
  }));

  return (
    <div className={styles.chartContainer}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ percentage }) => `${percentage}%`}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={EQUIPMENT_TYPE_COLORS[entry.name as keyof typeof EQUIPMENT_TYPE_COLORS] || '#1890ff'}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `${Number(value).toFixed(2)} kWh`}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
