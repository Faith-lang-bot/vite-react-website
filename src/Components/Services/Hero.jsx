import React from 'react';
import { Sparkle } from "lucide-react";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.serviceContainer}>

      <div className={styles.serviceWrapper}>

        <div className={styles.serviceBadge}>
          <Sparkle size={14} className={styles.badgeIcon} />
          <span>What We Offer</span>
        </div>

        <h1 className={styles.serviceTitle}>
          Services Built for <span className={styles.accentText}>Modern Brands</span>
        </h1>

        <p className={styles.serviceDescription}>
          From conception to launch and beyond, we offer everything your brand<br/>
          needs to thrive in the digital landscape.
        </p>

      </div>

    </section>
  );
}

export default Hero;