import React from 'react'
import styles from "./Hero.module.css"
import { Sparkle } from 'lucide-react'

function Hero() {
  return (
    <section className={styles.portifolioContainer}>

    <div className={styles.portifolioWrapper}>

        <div className={styles.portifolioContent}>

            <div className={styles.portifolioBadge}>
                <Sparkle size={12} color="#5d46ff" fill="#5d46ff" ></Sparkle>
                <span>Our Work</span>
            </div>

                <h1 className={styles.porifolioTitle}>Projects We're <span>Proud of</span></h1>
            
            <p className={styles.portifolioDescription}>A curated selection of our recent work across
            design, development, and<br/>digital marketing.</p>

        </div>
        

    </div>
    </section>
  )
}

export default Hero