import React from 'react';
import { Sparkle } from "lucide-react"; // 4-pointed star
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.heroContainer}>

      <div className={styles.heroContent}>

        {/* The Badge */}
        <div className={styles.heroBadge}>
          <Sparkle size={14} className={styles.badgeIcon} />
          <span>Our Story</span>
        </div>

        {/* Heading with Accent */}
        <h1 className={styles.heroTitle}>
          A Team Built on <span className={styles.accentText}>Creativity</span><br /> and Craft
        </h1>

        {/* Description with specific line breaks */}
        <p className={styles.heroDescription}>
          Since 2018, SparkStudio has been partnering with ambitious brands to create<br/>
          digital products that matter — combining strategy, design, and technology to<br/>
          drive real results.
        </p>

      </div>
    </section>
  );
}

export default Hero;