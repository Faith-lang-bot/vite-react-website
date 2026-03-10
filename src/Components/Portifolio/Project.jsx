import React from 'react'
import styles from "./Project.module.css"
import { ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'

function Project() {
  return (
    <section className={styles.projectContainer}>

        <div className={styles.projectWrapper}>

            <div className={styles.projectContent}>
                <h1 className={styles.projectTitle}>Let's Build Your Next Project</h1>
                <p className={styles.projectDescription}>Have a project in mind? We'd love to hear about it and see how we can bring it to life.</p>
            </div>

    <NavLink to="/contact" className={styles.projectBtn}>Start a Project
        <ArrowRight size={12} color='white' fill='white'/>
    </NavLink>

        </div>
    
    </section>
  )
}

export default Project