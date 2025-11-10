/**
 * 设备信息面板
 * 展示各HVAC设备的实时能耗数据
 */

import React from 'react';
import type { EnergyConsumption } from '@/types/equipment';
import { getEquipmentTypeLabel, getEquipmentStatusColor } from '@/utils/equipment';
import { formatEnergy, formatPower } from '@/utils/format';
import styles from './EquipmentPanel.module.css';

interface EquipmentInfoPanelProps {
  equipmentData: EnergyConsumption[];
  title?: string;
}

export const EquipmentInfoPanel: React.FC<EquipmentInfoPanelProps> = ({
  equipmentData,
  title = '设备能耗信息',
}) => {
  // 按设备分组
  const groupedByEquipment = Array.from(
    equipmentData.reduce((acc, item) => {
      if (!acc.has(item.equipmentId)) {
        acc.set(item.equipmentId, []);
      }
      acc.get(item.equipmentId)!.push(item);
      return acc;
    }, new Map())
  ).map(([, items]) => items[items.length - 1]); // 取最新数据

  return (
    <div className={styles.panel}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.grid}>
        {groupedByEquipment.map((item) => (
          <div key={item.equipmentId} className={styles.card}>
            <div className={styles.header}>
              <div>
                <h4 className={styles.name}>{item.equipmentName}</h4>
                <p className={styles.type}>
                  {getEquipmentTypeLabel(item.equipmentType)}
                </p>
              </div>
              <div className={styles.status}>
                <div className={styles.dot}></div>
                <span>在线</span>
              </div>
            </div>

            <div className={styles.metrics}>
              <div className={styles.metric}>
                <span className={styles.label}>瞬时功率</span>
                <span className={styles.value}>
                  {formatPower(item.power)} kW
                </span>
              </div>
              <div className={styles.metric}>
                <span className={styles.label}>能耗</span>
                <span className={styles.value}>
                  {formatEnergy(item.energy)} kWh
                </span>
              </div>
              {item.efficiency !== undefined && (
                <div className={styles.metric}>
                  <span className={styles.label}>效率</span>
                  <span className={styles.value}>
                    {(item.efficiency * 100).toFixed(1)}%
                  </span>
                </div>
              )}
              {item.temperature !== undefined && (
                <div className={styles.metric}>
                  <span className={styles.label}>温度</span>
                  <span className={styles.value}>
                    {item.temperature.toFixed(1)}°C
                  </span>
                </div>
              )}
              {item.flowRate !== undefined && (
                <div className={styles.metric}>
                  <span className={styles.label}>流量</span>
                  <span className={styles.value}>
                    {(item.flowRate * 60).toFixed(1)} L/min
                  </span>
                </div>
              )}
            </div>

            <div className={styles.footer}>
              <span className={styles.time}>
                {new Date(item.timestamp).toLocaleTimeString('zh-CN')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
