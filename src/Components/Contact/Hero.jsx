import React from 'react';
import styles from "./Hero.module.css";
import { Sparkle } from 'lucide-react';

function Hero() {
  return (
    <section className={styles.heroContainer}>
      <div className={styles.heroWrapper}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <Sparkle size={14} className={styles.badgeIcon} fill="#5d46ff"/>
            <span>Get in Touch</span>
          </div>

          <h1 className={styles.heroTitle}>
            Let's Start a <span className={styles.highlight}>Conversation</span>
          </h1>
          <p className={styles.heroDescription}>
            Have a project in mind, a question, or just want to say hi?<br/>
            We'd love to hear from you.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;