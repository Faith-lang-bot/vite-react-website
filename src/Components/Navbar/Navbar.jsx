import React, { useState } from 'react';
import { Zap, Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <section className={styles.navbarSection}>
      <div className={styles.navbar}>
        
        <div className={styles.navbarTitle}>
          <Zap size={24} color="#5d46ff" fill="#5d46ff" />
          <h1>Spark<span>Studio</span></h1>
        </div>

        {/* The 'open' class is toggled based on state */}
        <ul className={`${styles.navMenu} ${isMenuOpen ? styles.navMenuOpen : ""}`}>
          <li><NavLink to='/home' onClick={toggleMenu}>Home</NavLink></li>
          <li><NavLink to='/about' onClick={toggleMenu}>About</NavLink></li>
          <li><NavLink to='/services' onClick={toggleMenu}>Services</NavLink></li>
          <li><NavLink to='/portfolio' onClick={toggleMenu}>Portfolio</NavLink></li>
          <li><NavLink to='/contact' onClick={toggleMenu}>Contact</NavLink></li>
        </ul>

        <div className={styles.navbarIcons} onClick={toggleMenu}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        <div className={styles.btn}>
          <NavLink to="/login" className={styles.loginBtn} onClick={toggleMenu}>LOGIN</NavLink>
          <NavLink to="/signup" className={styles.signupBtn} onClick={toggleMenu}>SIGNUP</NavLink>
          <NavLink to="/contact" className={styles.contactBtn} onClick={toggleMenu}>Get in Touch</NavLink>
        </div>

      </div>
    </section>
  );
}

export default Navbar;