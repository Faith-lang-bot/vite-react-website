import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import styles from './Question.module.css';

function Question() {
  // useState(0) initializes it to 0, so the first FAQ item starts open.
  const [openIndex, setOpenIndex] = useState(0); // Set first item open by default

  const faqData = [
    {
      question: "How long does a typical project take?",
      answer: "It depends on scope, but most web projects take 4–8 weeks. We'll give you a detailed timeline after our discovery call."
    },
    {
      question: "Do you work with startups or only established companies?",
      answer: "We work with both! We tailor our process to fit the needs of early-stage startups as well as established brands looking for a refresh."
    },
    {
      question: "What information do you need to get started?",
      answer: "Generally, a project brief, any existing brand guidelines, and a clear idea of your primary goals are the best places to start."
    },
    {
      question: "Do you offer ongoing support after launch?",
      answer: "Yes, we offer various maintenance packages to ensure your project remains updated and secure after the initial launch."
    }
  ];

  // If the clicked item is already open (openIndex === index), it closes it by setting openIndex to null.
  // If it’s closed, it opens it by setting openIndex to the clicked index.
  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.questionContainer}>
      <div className={styles.questionWrapper}>
        <h1 className={styles.questionTitle}>Frequently Asked Questions</h1>
        
        <div className={styles.faqList}>
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className={`${styles.faqItem} ${openIndex === index ? styles.active : ''}`}
            >
              <div 
                className={styles.faqHeader} 
                onClick={() => toggleAccordion(index)}
              >
                <h2>{item.question}</h2>
                {openIndex === index ? (
                  <ChevronUp size={18} className={styles.icon} />
                ) : (
                  <ChevronDown size={18} className={styles.icon} />
                )}
              </div>
              
              {openIndex === index && (
                <div className={styles.faqAnswer}>
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Question;