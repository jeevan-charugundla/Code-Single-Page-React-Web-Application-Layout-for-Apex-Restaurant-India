import React from 'react';
import styles from '../App.module.css';

export default function Menu({ items = [] }) {
  return (
    <section id="menu" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Menu</h2>
          <p className={styles.sectionDesc}>
            Thoughtfully prepared dishes made with seasonal produce and aromatic
            spices.
          </p>
        </div>

        <div className={styles.menuGrid}>
          {items.map((item) => (
            <article key={item.id} className={styles.menuCard}>
              <img
                src={`/assets/${item.image}`}
                alt={item.name}
                className={styles.menuImage}
              />
              <div className={styles.menuBody}>
                <div className={styles.menuTop}>
                  <h3 className={styles.menuName}>{item.name}</h3>
                  <span className={styles.menuPrice}>₹{item.price}</span>
                </div>
                <p className={styles.menuDesc}>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
