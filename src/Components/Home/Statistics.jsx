import React from 'react';
import styles from "./Statistics.module.css";

function Statistics() {
  return (
    <section className={styles.statsContainer}>
      <div className={styles.statsContent}>

        <div className={styles.statItem}>
          <h2>150+</h2>
          <p>Projects Delivered</p>
        </div>

        <div className={styles.statItem}>
          <h2>98%</h2>
          <p>Client Satisfaction</p>
        </div>

        <div className={styles.statItem}>
          <h2>8+</h2>
          <p>Years Experience</p>
        </div>

        <div className={styles.statItem}>
          <h2>40+</h2>
          <p>Team Members</p>
        </div>

      </div>
    </section>
  );
}

export default Statistics;