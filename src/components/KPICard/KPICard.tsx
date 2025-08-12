import React from 'react';
import styles from './KPICard.module.css';

interface KPICardProps {
  count: number;
  label: string;
  color: 'danger' | 'warning' | 'primary';
}

const colorMap = {
  danger: { bg: '#fdecea', text: '#b71c1c' },
  warning: { bg: '#fff4e5', text: '#8a4b0a' },
  primary: { bg: '#e8f1fc', text: '#0a3d8f' }
};

const KPICard: React.FC<KPICardProps> = ({ count, label, color }) => {
  const colors = colorMap[color];
  return (
    <div
      className={styles.card}
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      <div className={styles.count}>{count}</div>
      <div className={styles.label}>{label}</div>
    </div>
  );
};

export default KPICard;