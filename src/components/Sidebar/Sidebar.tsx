import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const icons = {
  plus: (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M8 1a1 1 0 011 1v5h5a1 1 0 110 2H9v5a1 1 0 11-2 0V9H2a1 1 0 110-2h5V2a1 1 0 011-1z"
        fill="currentColor"
      />
    </svg>
  ),
  table: (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M0 2a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H2a2 2 0 01-2-2V2zm2-1a1 1 0 00-1 1v2h14V2a1 1 0 00-1-1H2zm13 4H1v8a1 1 0 001 1h12a1 1 0 001-1V5zM2 8h4V6H2v2zm5 0h4V6H7v2zm5 0h2V6h-2v2zm-10 3h4V9H2v2zm5 0h4V9H7v2zm5 0h2V9h-2v2z"
        fill="currentColor"
      />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M0 0h2v15h14v2H0V0zm4 9h2v6H4V9zm4-4h2v10H8V5zm4-3h2v13h-2V2z"
        fill="currentColor"
      />
    </svg>
  )
};

const Sidebar: React.FC = () => {
  const links = [
    { to: '/dashboard', icon: icons.chart, label: 'Dashboard' },
    { to: '/reports', icon: icons.table, label: 'Reports' }
  ];
  return (
    <nav className={styles.sidebar} aria-label="Main navigation">
      <button
        type="button"
        className={styles.composeButton}
        aria-label="Create report"
      >
        {icons.plus}
      </button>
      <ul className={styles.navList}>
        {links.map(link => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
              }
              aria-label={link.label}
            >
              {link.icon}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;