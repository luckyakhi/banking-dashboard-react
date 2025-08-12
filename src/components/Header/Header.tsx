import React from 'react';
import styles from './Header.module.css';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Activity Dashboard</h1>
      <div className={styles.right}>
        <span className={styles.greeting}>Good Morning, John</span>
        <img
          src="https://avatars.dicebear.com/api/initials/john.svg"
          alt="John avatar"
          className={styles.avatar}
        />
      </div>
    </header>
  );
};

export default Header;