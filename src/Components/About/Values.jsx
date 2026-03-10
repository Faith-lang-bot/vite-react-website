import React from 'react';
import { Heart, Lightbulb, Users, Award } from "lucide-react";
import styles from "./Values.module.css";

function Values({ values }) {
  const iconMap = { Heart, Lightbulb, Users, Award };

  return (
    <section className={styles.valueSection}>
      <h1 className={styles.valueTitle}>Our Values</h1>

      <div className={styles.valueText}>
        <p>The principles that guide every decision we make.</p>
      </div>

      <div className={styles.valuesGrid}>
        {values.map((value, index) => {
          const Icon = iconMap[value.icon];
          return (
            <div className={styles.valueCard} key={index}>
              {/* Icon container with soft pastel background */}
              <div
                className={styles.valueIconContainer}
                style={{ backgroundColor: value.bgColor }}
              >
                <Icon size={24} color={value.iconColor} />
              </div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Values;