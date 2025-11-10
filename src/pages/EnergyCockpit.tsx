/**
 * 地铁HVAC系统能源驾驶舱
 * 主页面组件 - 集成所有功能和数据展示
 */

import React, { useEffect, useState } from 'react';
import { useStationStore } from '@/stores/station';
import { useEnergyStore } from '@/stores/energy';
import { getStations, getStationDashboard } from '@/api/station';
import { getRealtimeEnergyConsumption, getEnergyStatistics } from '@/api/energy';
import { getCategoryBreakdown, getYearOnYearComparison, getMonthOnMonthComparison } from '@/api/analysis';
import { KPICard } from '@/components/KPI/KPICard';
import { EnergyTimeSeriesChart } from '@/components/Charts/EnergyTimeSeriesChart';
import { CategoryBreakdownChart } from '@/components/Charts/CategoryBreakdownChart';
import { ComparisonChart } from '@/components/Charts/ComparisonChart';
import { EquipmentInfoPanel } from '@/components/EquipmentPanel/EquipmentInfoPanel';
import { DateRangePicker } from '@/components/DatePicker/DateRangePicker';
import styles from './EnergyCockpit.module.css';

export const EnergyCockpit: React.FC = () => {
  const stationStore = useStationStore();
  const energyStore = useEnergyStore();
  const [refreshing, setRefreshing] = useState(false);

  // 初始化 - 加载车站列表
  useEffect(() => {
    const initializeData = async () => {
      try {
        const stations = await getStations();
        stationStore.setStations(stations);
        if (stations.length > 0) {
          stationStore.setSelectedStation(stations[0]);
        }
      } catch (error) {
        console.error('Failed to load stations:', error);
        stationStore.setError('加载车站列表失败');
      }
    };

    initializeData();
  }, []);

  // 当选中车站变化时，加载能源数据
  useEffect(() => {
    if (!stationStore.selectedStation) return;

    const loadEnergyData = async () => {
      setRefreshing(true);
      try {
        const stationId = stationStore.selectedStation!.id;
        const { startDate, endDate } = energyStore.selectedPeriod;

        // 并行加载所有数据
        const [dashboard, realtimeData, statistics, breakdown, yoyComparison, momComparison] =
          await Promise.all([
            getStationDashboard(stationId),
            getRealtimeEnergyConsumption(stationId),
            getEnergyStatistics(stationId, startDate, endDate),
            getCategoryBreakdown(stationId, startDate, endDate),
            getYearOnYearComparison(stationId, endDate),
            getMonthOnMonthComparison(stationId, endDate),
          ]);

        stationStore.setDashboard(dashboard);
        energyStore.setRealtimeConsumption(realtimeData);
        energyStore.setStatistics(statistics);
        energyStore.setCategoryBreakdown(breakdown);
        energyStore.setYoyComparison(yoyComparison);
        energyStore.setMomComparison(momComparison);
        energyStore.setError(null);
      } catch (error) {
        console.error('Failed to load energy data:', error);
        energyStore.setError('加载能源数据失败');
      } finally {
        setRefreshing(false);
      }
    };

    loadEnergyData();
  }, [stationStore.selectedStation, energyStore.selectedPeriod]);

  const handleStationChange = (stationId: string) => {
    const station = stationStore.stations.find((s) => s.id === stationId);
    if (station) {
      stationStore.setSelectedStation(station);
    }
  };

  const handleDateChange = (startDate: string, endDate: string) => {
    energyStore.setSelectedPeriod(startDate, endDate);
  };

  const dashboard = stationStore.dashboard;
  const statistics = energyStore.statistics;

  return (
    <div className={styles.container}>
      {/* 头部 */}
      <div className={styles.header}>
        <h1 className={styles.title}>地铁环控节能系统能源驾驶舱</h1>
        <div className={styles.controls}>
          <select
            value={stationStore.selectedStation?.id || ''}
            onChange={(e) => handleStationChange(e.target.value)}
            className={styles.select}
          >
            {stationStore.stations.map((station) => (
              <option key={station.id} value={station.id}>
                {station.name}
              </option>
            ))}
          </select>

          <DateRangePicker
            startDate={energyStore.selectedPeriod.startDate}
            endDate={energyStore.selectedPeriod.endDate}
            onDateChange={handleDateChange}
          />

          {refreshing && <span className={styles.loading}>加载中...</span>}
        </div>
      </div>

      {energyStore.error && (
        <div className={styles.error}>{energyStore.error}</div>
      )}

      {/* KPI指标区 */}
      {dashboard && (
        <div className={styles.kpiSection}>
          <div className={styles.gridContainer}>
            <KPICard
              title="总能耗"
              value={dashboard.totalConsumption}
              unit="kWh"
              icon="⚡"
              color="#1890ff"
            />
            <KPICard
              title="峰值负荷"
              value={dashboard.peakLoad}
              unit="kW"
              icon="📈"
              color="#faad14"
            />
            <KPICard
              title="平均负荷"
              value={dashboard.averageLoad}
              unit="kW"
              icon="📊"
              color="#52c41a"
            />
            <KPICard
              title="能效"
              value={dashboard.efficiency}
              unit="kWh/m²"
              icon="♻️"
              color="#13c2c2"
            />
            <KPICard
              title="成本估算"
              value={dashboard.costEstimate}
              unit="¥"
              icon="💰"
              color="#722ed1"
            />
            <KPICard
              title="CO2排放"
              value={dashboard.co2Emissions}
              unit="kg"
              icon="🌍"
              color="#f5222d"
            />
          </div>
        </div>
      )}

      {/* 同环比指标 */}
      {(energyStore.yoyComparison || energyStore.momComparison) && (
        <div className={styles.comparisonSection}>
          <div className={styles.gridContainer}>
            {energyStore.yoyComparison && (
              <KPICard
                title="年同比"
                value={energyStore.yoyComparison.changeRate}
                unit="%"
                trend={energyStore.yoyComparison.changeRate > 0 ? 'up' : 'down'}
                icon="📅"
                color="#1890ff"
              />
            )}
            {energyStore.momComparison && (
              <KPICard
                title="月环比"
                value={energyStore.momComparison.changeRate}
                unit="%"
                trend={energyStore.momComparison.changeRate > 0 ? 'up' : 'down'}
                icon="📆"
                color="#52c41a"
              />
            )}
          </div>
        </div>
      )}

      {/* 设备能耗信息面板 */}
      {energyStore.realtimeConsumption.length > 0 && (
        <EquipmentInfoPanel
          equipmentData={energyStore.realtimeConsumption}
          title="设备能耗实时信息"
        />
      )}

      {/* 图表区 */}
      <div className={styles.chartsSection}>
        <div className={styles.chartRow}>
          {energyStore.realtimeConsumption.length > 0 && (
            <div className={styles.chartColumn}>
              <EnergyTimeSeriesChart
                data={energyStore.realtimeConsumption}
                title="能耗时间序列"
                height={400}
              />
            </div>
          )}
        </div>

        <div className={styles.chartRow}>
          {energyStore.categoryBreakdown.length > 0 && (
            <div className={styles.chartColumnHalf}>
              <CategoryBreakdownChart
                data={energyStore.categoryBreakdown}
                title="设备分类能耗占比"
                height={400}
              />
            </div>
          )}

          {statistics && (
            <div className={styles.chartColumnHalf}>
              <ComparisonChart
                data={[
                  {
                    name: `本期 (${energyStore.selectedPeriod.startDate}至${energyStore.selectedPeriod.endDate})`,
                    current: statistics.total,
                    previous: statistics.total * 0.9, // 示例对比数据
                  },
                ]}
                title="能耗对比分析"
                height={400}
                yAxisLabel="能耗 (kWh)"
              />
            </div>
          )}
        </div>
      </div>

      {/* 统计数据摘要 */}
      {statistics && (
        <div className={styles.statsSection}>
          <h3>能耗统计摘要</h3>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>总能耗</span>
              <span className={styles.statValue}>{statistics.total.toFixed(2)} kWh</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>平均能耗</span>
              <span className={styles.statValue}>{statistics.average.toFixed(2)} kWh</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>峰值</span>
              <span className={styles.statValue}>
                {statistics.peak.toFixed(2)} kWh ({statistics.peakTime})
              </span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>最低值</span>
              <span className={styles.statValue}>
                {statistics.minimum.toFixed(2)} kWh ({statistics.minimumTime})
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
