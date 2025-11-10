/**
 * 日期范围选择器
 */

import React, { useState } from 'react';
import { formatDate, getDateRange, getCurrentMonthRange, getPreviousMonthRange } from '@/utils/date';
import styles from './DateRangePicker.module.css';

interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onDateChange: (startDate: string, endDate: string) => void;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  startDate,
  endDate,
  onDateChange,
}) => {
  const [showPicker, setShowPicker] = useState(false);

  const handleQuickSelect = (type: string) => {
    let range;
    switch (type) {
      case 'today': {
        const today = new Date().toISOString().split('T')[0];
        range = { startDate: today, endDate: today };
        break;
      }
      case 'week':
        range = getDateRange(7);
        break;
      case 'month':
        range = getDateRange(30);
        break;
      case 'currentMonth':
        range = getCurrentMonthRange();
        break;
      case 'previousMonth':
        range = getPreviousMonthRange();
        break;
      default:
        return;
    }
    onDateChange(range.startDate, range.endDate);
    setShowPicker(false);
  };

  return (
    <div className={styles.pickerContainer}>
      <div className={styles.display}>
        <input
          type="date"
          value={startDate}
          onChange={(e) => onDateChange(e.target.value, endDate)}
          className={styles.input}
        />
        <span className={styles.separator}>至</span>
        <input
          type="date"
          value={endDate}
          onChange={(e) => onDateChange(startDate, e.target.value)}
          className={styles.input}
        />
      </div>

      <button
        className={styles.button}
        onClick={() => setShowPicker(!showPicker)}
      >
        快速选择
      </button>

      {showPicker && (
        <div className={styles.dropdown}>
          <button onClick={() => handleQuickSelect('today')}>今天</button>
          <button onClick={() => handleQuickSelect('week')}>最近7天</button>
          <button onClick={() => handleQuickSelect('month')}>最近30天</button>
          <button onClick={() => handleQuickSelect('currentMonth')}>本月</button>
          <button onClick={() => handleQuickSelect('previousMonth')}>上月</button>
        </div>
      )}
    </div>
  );
};
