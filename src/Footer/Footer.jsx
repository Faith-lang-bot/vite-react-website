import React from 'react';
import { Zap } from 'lucide-react';
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        {/* Column 1: Brand */}
        <div className={styles.footerBrand}>
          <div className={styles.logo}>
            <Zap size={20} fill="#6366f1" color="#6366f1" />
            <span className={styles.logoText}>
              Spark<span className={styles.logoAccent}>Studio</span>
            </span>
          </div>
          <p>
            We craft beautiful digital experiences that help<br/>
            businesses grow and connect with their audiences.
          </p>
        </div>

        {/* Column 2: Pages */}
        <div className={styles.footerLinks}>
          <h4>Pages</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Portfolio</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className={styles.footerContact}>
          <h4>Contact</h4>
          <p>hello@sparkstudio.com</p>
          <p>+1 (555) 234-5678</p>
          <p>San Francisco, CA</p>
        </div>
      </div>

      <div className={styles.footerCopyright}>
        <p>© {new Date().getFullYear()} SparkStudio. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;