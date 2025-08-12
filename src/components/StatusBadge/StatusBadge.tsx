import React from 'react';
import styles from './StatusBadge.module.css';
import { statusColors } from '../../lib/utils';

interface StatusBadgeProps {
  status: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const colors = statusColors(status);
  return (
    <span
      className={styles.badge}
      style={{ color: colors.text, backgroundColor: colors.bg }}
      aria-label={`Status ${status}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;