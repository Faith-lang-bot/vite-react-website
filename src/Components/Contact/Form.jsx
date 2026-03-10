import React from 'react';
import { Mail, Phone, MapPin, Send } from "lucide-react";
import styles from "./Form.module.css";

function Form() {
  const contacts = [
    { title: "Email", description: "hello@sparkstudio.com", color: "#5d46ff", icon: Mail },
    { title: "Phone", description: "+1 (555) 234-5678", color: "#5d46ff", icon: Phone },
    { title: "Office", description: "123 Market St, San Francisco, CA 94105", color: "#5d46ff", icon: MapPin },
  ];

  return (
    <section className={styles.formContainer}>
      
      {/* Left side: Contact info */}
      <div className={styles.formWrapper}>
        <h1 className={styles.formTitle}>Contact Info</h1>
        <div className={styles.formContent}>
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <div className={styles.formItem} key={index}>
                <div className={styles.initialBox} style={{ backgroundColor: contact.color }}>
                  <Icon size={24} color="#fff" />
                </div>
                <div className={styles.itemText}>
                  <h2>{contact.title}</h2>
                  <p>{contact.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.formBox}>
          <h1>Business Hours</h1>
          <div className={styles.hours}>
            <div className={styles.dayRow}>
              <h2>Monday – Friday</h2>
              <p>9am – 6pm PST</p>
            </div>
            <div className={styles.dayRow}>
              <h2>Saturday</h2>
              <p>10am – 2pm PST</p>
            </div>
            <div className={styles.dayRow}>
              <h2>Sunday</h2>
              <p>Closed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side: Form */}
      <form className={styles.formRight}>

        <div className={styles.formDetails}>

          <div>
          <label>Full Name</label>
          <input type="text" placeholder="Jane Smith" />
          </div>

<div>
          <label>Email Address</label>
          <input type="text" placeholder="jane@company.com" />
</div>

<div>
          <label>Subject</label>
          <input type="text" placeholder="Project inquiry" />
</div>

<div>
          <label>Budget Range</label>
          <select>
            <option>Select a range</option>
            <option>Under $5,000</option>
            <option>$5,000 - $15,000</option>
            <option>$15,000 - $50,000</option>
            <option>Over $50,000</option>
          </select>
          </div>

          <label>Message</label>
          <textarea placeholder="Tell us about your project, goals, or any questions you have..." />
        </div>

        <div className={styles.btn}>
          <button type="submit">
            Send Message <Send size={18} color="white" />
          </button>
        </div>
      </form>

    </section>
  );
}

export default Form;