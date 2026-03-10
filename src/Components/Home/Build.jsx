import React from 'react'
import styles from "./Build.module.css";
import { CheckCircle, ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom';

function Build() {
  
  const features = [
    "No hidden fees",
    "Fast turnaround",
    "Dedicated support",
    "100% satisfaction"
  ];

  return (
    <section className={styles.build}>
      <h1 className={styles.buildTitle}>
        Ready to Build Something Great?
      </h1>
      
      <div className={styles.buildText}>
        <p>
          Let's talk about your project. We'd love to help you create something extraordinary.
        </p>
      </div>

      <div className={styles.buildBtns}>
        <NavLink to="/contact" className={styles.btnPrimary}>
          Start a Conversation <ArrowRight size={18}/>
        </NavLink>

        <NavLink to="/services"className={styles.btnSecondary}>
          Explore Services
        </NavLink>
      </div>

      <div className={styles.buildFeaturesContainer}>
        {features.map((feature, index) => (
          <div className={styles.buildParas} key={index}>
            <CheckCircle size={18} color="#22c55e" />
            <p>{feature}</p>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Build;