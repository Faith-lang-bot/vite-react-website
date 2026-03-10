import React from 'react'
import { Palette, Code, BarChart3, Megaphone } from "lucide-react"
import styles from "./Work.module.css";

const iconMap = { Palette, Code, BarChart3, Megaphone }

function Work({ works }) {
  return (
    <section className={styles.work}>

      <h1 className={styles.workTitle}>What We Do Best</h1>

      <div className={styles.workText}>
        <p>A full suite of digital services to take your brand from idea to impact.</p>
      </div>

      <div className={styles.worksGrid}>
        {works.map((work, index) => {
          const Icon = iconMap[work.icon];

          return (
            <div className={styles.workCard} key={index}>

              <div
                className={styles.workIcon}
                style={{ backgroundColor: work.color }}
              >
                <Icon size={28} color="white" />
              </div>

              <h3>{work.title}</h3>
              <p>{work.description}</p>

            </div>
          );
        })}
      </div>

    </section>
  );
}

export default Work;