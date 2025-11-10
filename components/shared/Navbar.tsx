import React from 'react';
import styles from '@/styles/Navbar.module.css';

interface NavbarProps {
  variant?: 'default' | 'recibos' | 'reportes';
}

const Navbar: React.FC<NavbarProps> = ({ variant = 'default' }) => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContent}>
        <button 
          className={`${styles.navButton} ${variant === 'reportes' ? styles.active : ''}`}
          aria-label="Reportes"
        >
          <svg className={styles.iconReportes} viewBox="0 0 23 31" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.5 0C17.8513 0 23 5.14873 23 11.5C23 17.8513 17.8513 23 11.5 23C5.14873 23 0 17.8513 0 11.5C0 5.14873 5.14873 0 11.5 0Z" fill={variant === 'reportes' ? '#005882' : '#C4C4C4'}/>
            <path d="M10.5 12.5V5.5H12.5V12.5H10.5Z" fill="white"/>
          </svg>
        </button>

        <button 
          className={`${styles.navButton} ${variant === 'default' ? styles.active : ''}`}
          aria-label="Home"
        >
          <svg className={styles.iconHome} viewBox="0 0 29 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.5 0L29 14.5L14.5 29L0 14.5L14.5 0Z" fill={variant === 'default' ? '#005882' : '#C4C4C4'}/>
          </svg>
        </button>

        <button 
          className={`${styles.navButton} ${variant === 'recibos' ? styles.active : ''}`}
          aria-label="Recibos"
        >
          <svg className={styles.iconRecibos} viewBox="0 0 26 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.1818 0H5.81818C2.60455 0 0 2.60455 0 5.81818V26.1818C0 29.3955 2.60455 32 5.81818 32H20.1818C23.3955 32 26 29.3955 26 26.1818V5.81818C26 2.60455 23.3955 0 20.1818 0Z" fill={variant === 'recibos' ? '#005882' : '#C4C4C4'}/>
            <path d="M19 8H7V10H19V8Z" fill="white"/>
            <path d="M19 14H7V16H19V14Z" fill="white"/>
            <path d="M19 20H7V22H19V20Z" fill="white"/>
          </svg>
        </button>
      </div>
      <div 
        className={`${styles.indicator} ${
          variant === 'default' ? styles.indicatorHome :
          variant === 'recibos' ? styles.indicatorRecibos :
          styles.indicatorReportes
        }`}
      />
    </nav>
  );
};

export default Navbar;