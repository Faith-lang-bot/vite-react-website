import React from 'react';
import styles from "./Work.module.css";

function Work() {

    const works = [
        {
            number:"01",
            title:"Discovery",
            description:"We learn about your goals, audience, and challenges through in-depth conversations."
        },
        {
            number:"02",
            title:"Strategy",
            description:"We map out a clear plan, timelines, and deliverables tailored to your needs."
        },
        {
            number:"03",
            title:"Creation",
            description:"Our team designs and builds your solution with regular checkpoints and feedback loops."
        },
        {
            number:"04",
            title:"Launch",
            description:"We deploy, test, and hand off your project — then continue supporting you afterward."
        },
    ];

  return (
    <section className={styles.workContainer}>

      <div className={styles.workHeader}>
        <h1 className={styles.mainTitle}>How We Work</h1>
        <p className={styles.subTitle}>
          A simple, transparent process designed to deliver results<br/>
          efficiently.
        </p>
      </div>

      <div className={styles.workContent}>
        {works.map((work, index) => (
          <div className={styles.workItem} key={index}>
            <div className={styles.initialBox} style={{ backgroundColor: work.color }}>
              {work.number}
            </div>
            <h2>{work.title}</h2>
            <p>{work.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Work;