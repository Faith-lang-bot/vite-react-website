import React from 'react';
import styles from "./Book.module.css";
import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

function Book() {
  return (
    <section className={styles.bookContainer}>
      <div className={styles.bookWrapper}> 
        <h1 className={styles.bookTitle}>Not Sure Where to Start?</h1>
        <p className={styles.bookDescription}>
          Book a free 30-minute discovery call. We'll figure out exactly what you need and how we can help.
        </p>
        
        <NavLink to="/contact" className={styles.btn}>
          Book a Free Call 
          <ArrowRight size={18} className={styles.btnIcon} />
        </NavLink>
      </div>
    </section>
  );
}

export default Book;