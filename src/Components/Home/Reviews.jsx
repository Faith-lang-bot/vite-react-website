import React from 'react';
import { Star } from "lucide-react";
import styles from "./Reviews.module.css";

function Reviews() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, NovaTech",
      text: '"SparkStudio transformed our online presence completely. The results exceeded every expectation we had."'
    },
    {
      name: "James Okafor",
      role: "Founder, BuildRight",
      text: '"Professional, fast, and incredibly talented. Our new website drove a 3x increase in leads."'
    },
    {
      name: "Maria Lopez",
      role: "Marketing Dir., Luma",
      text: '"The team understood our vision instantly and delivered something truly world-class."'
    }
  ];

  return (
    <section className={styles.reviews}>
      <h1 className={styles.reviewsTitle}>What Clients Say</h1>

      <div className={styles.reviewsGrid}>
        {testimonials.map((item, index) => (
          <div className={styles.reviewsCard} key={index}>
            
            <div className={styles.starsRow}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#facc15" color="#facc15" />
              ))}
            </div>
            
            <p className={styles.reviewText}>{item.text}</p>

            <div className={styles.clientInfo}>
              <h4 className={styles.clientName}>{item.name}</h4>
              <p className={styles.clientRole}>{item.role}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;