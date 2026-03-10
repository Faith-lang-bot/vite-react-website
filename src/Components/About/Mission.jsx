import React from 'react';
import { ArrowRight } from "lucide-react";
import styles from "./Mission.module.css";
import { NavLink } from 'react-router-dom';

function Mission() {
  const teamImage = "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWFtfGVufDF8fHx8MTc3MjY2OTg4Nnww&ixlib=rb-4.1.0&q=80&w=1080";

  return (
    <section className={styles.missionContainer}>

      <div className={styles.missionWrapper}>
        
        {/* Left Side: Text Content */}
        <div className={styles.missionTextContent}>

          <h1 className={styles.missionTitle}>Our Mission</h1>

          <p className={styles.missionDescription}>
            We believe great design is more than aesthetics — it's problem-solving.
            Our mission is to bridge the gap between how businesses see themselves
            and how the world sees them, crafting digital experiences that are both
            beautiful and effective.

            <br /><br />

            Every project we take on gets our full attention, creativity, and expertise.
            We're not just a vendor; we become true partners in your growth.
          </p>
          
          <NavLink to="/services" className={styles.missionBtn}>
            See What We Offer <ArrowRight size={18} />
          </NavLink>
        </div>

        {/* Right Side: Image */}
        <div className={styles.missionImageContainer}>
          <img src={teamImage} alt='Modern office workspace team' className={styles.missionImage}/>
        </div>

      </div>
    </section>
  );
}

export default Mission;