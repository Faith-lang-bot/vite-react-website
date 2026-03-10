import React from 'react';
import { Star, ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";
import { NavLink } from 'react-router-dom';

const heroImage = "https://images.unsplash.com/photo-1666698809123-44e998e93f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRpZ2l0YWwlMjBkZXNpZ24lMjBhZ2VuY3l8ZW58MXx8fHwxNzcyNzg2OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080";

function Hero() {
  return (
    <section className={styles.heroContainer}>
      
      <div className={styles.heroWrapper}>
        
        <div className={styles.heroContent}>
          
          <div className={styles.heroBadge}>
            <Star size={14} color="#5d46ff" fill="#5d46ff" />
            <span>Digital Creative Agency</span>
          </div>

          <h1 className={styles.heroTitle}>
            We Build Digital<br />
            <span className={styles.accentText}>Experiences</span> That<br />
            Inspire & Convert
          </h1>

          <p className={styles.heroDescription}>
            From stunning web design to performance marketing — we<br />
            help brands stand out, grow faster, and leave a lasting<br />
            impression.
          </p>

          <div className={styles.heroBtns}>
            <NavLink to="/services" className={styles.btnPrimary}>
              View Our Work <ArrowRight size={18} />
            </NavLink>

            <NavLink to="/contact"className={styles.btnSecondary}>
              Start a Project
            </NavLink>
          </div>

        </div>

        <div className={styles.heroImageContainer}>
          <img src={heroImage} alt='Creative Agency Office' />
        </div>

      </div>
    </section>
  );
}

export default Hero;