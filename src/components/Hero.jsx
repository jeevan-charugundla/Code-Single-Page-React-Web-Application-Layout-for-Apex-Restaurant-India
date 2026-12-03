import React from 'react';
import styles from '../App.module.css';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div>
          <span className={styles.eyebrow}>Seasonal Indian Kitchen</span>
          <h1 className={styles.heroTitle}>
            Fresh regional flavors, crafted daily.
          </h1>
          <p className={styles.heroSubtitle}>
            From charred paneer bowls and wholesome seasonal thalis to bright
            mango desserts, Apex Restaurant India brings comforting classics to
            your table.
          </p>
          <div className={styles.heroActions}>
            <a href="#menu" className={styles.primaryBtn}>
              Explore Menu
            </a>
            <a href="#register" className={styles.secondaryBtn}>
              Book a Table
            </a>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <img
            src="/assets/hero.webp"
            alt="Signature dishes served at Apex Restaurant India"
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
}
