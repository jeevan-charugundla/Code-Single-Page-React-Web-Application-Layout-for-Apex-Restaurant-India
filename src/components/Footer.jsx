import React from 'react';
import styles from '../App.module.css';

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div>
            <div className={styles.footerBrand}>
              <img
                src="/assets/logo.svg"
                alt="Apex Restaurant India logo"
                className={styles.brandLogo}
              />
              <span>Apex Restaurant India</span>
            </div>
            <p className={styles.footerText}>
              Fresh seasonal bowls, regional thalis, and warm hospitality.
            </p>
          </div>

          <div>
            <h3 className={styles.footerHeading}>Opening Hours</h3>
            <p className={styles.footerText}>Mon – Fri: 11:30 AM – 10:30 PM</p>
            <p className={styles.footerText}>Sat – Sun: 11:00 AM – 11:00 PM</p>
          </div>

          <div>
            <h3 className={styles.footerHeading}>Visit & Contact</h3>
            <p className={styles.footerText}>Indiranagar, Bengaluru</p>
            <p className={styles.footerText}>hello@apexrestaurant.in</p>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} Apex Restaurant India</span>
          <span>All prices in INR (₹)</span>
        </div>
      </div>
    </footer>
  );
}
