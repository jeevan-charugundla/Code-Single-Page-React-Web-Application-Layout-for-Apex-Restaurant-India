import React from 'react';
import styles from '../App.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <a href="#hero" className={styles.brand}>
          <img
            src="/assets/logo.svg"
            alt="Apex Restaurant India logo"
            className={styles.brandLogo}
          />
          <span>Apex Restaurant India</span>
        </a>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a href="#hero" className={styles.navLink}>
            Home
          </a>
          <a href="#menu" className={styles.navLink}>
            Menu
          </a>
          <a href="#footer" className={styles.navLink}>
            Visit
          </a>
          <a href="#register" className={styles.navCta}>
            Reserve Table
          </a>
        </nav>
      </div>
    </header>
  );
}
