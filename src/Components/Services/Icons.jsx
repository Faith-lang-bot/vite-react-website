import React from 'react';
import { Palette, Code2, Smartphone, CheckCircle2, ArrowRight, BarChart3, Megaphone, ShieldCheck } from "lucide-react";
import styles from "./Icons.module.css";
import { NavLink } from 'react-router-dom';

const icons = [
  {
    title: "UI/UX Design",
    description: "User-centered design that looks beautiful and performs even better. We create interfaces people love to use.",
    icon: <Palette size={24} color="#6366f1" />,
    iconBg: "#f5f3ff",
    features: [
      "User research & wireframing",
      "Prototyping & testing",
      "Design systems",
      "Brand identity"
    ],
    price: "From $2,500"
  },
  {
    title: "Web Development",
    description: "Performant, scalable, and maintainable web applications built with cutting-edge technologies.",
    icon: <Code2 size={24} color="#a855f7" />,
    iconBg: "#faf5ff",
    features: [
      "React / Next.js apps",
      "E-commerce platforms",
      "CMS integration",
      "API development"
    ],
    price: "From $4,000"
  },
  {
    title: "Mobile Apps",
    description: "Cross-platform mobile applications that deliver seamless experiences on iOS and Android.",
    icon: <Smartphone size={24} color="#ec4899" />,
    iconBg: "#fdf2f8",
    features: [
      "React Native development",
      "App Store submission",
      "Push notifications",
      "Offline support"
    ],
    price: "From $6,000"
  },
  {
    title: "SEO & Analytics",
    description: "Improve your search rankings and make data-driven decisions with our analytics expertise.",
    icon: <BarChart3 size={24} color="#d97706" />,
    iconBg: "#fef3c7",
    features: [
      "Technical SEO audit",
      "Keyword strategy",
      "Google Analytics setup",
      "Monthly reporting"
    ],
    price: "From $800/mo"
  },
  {
    title: "Digital Marketing",
    description: "Targeted campaigns that reach the right audience at the right time across all digital channels.",
    icon: <Megaphone size={24} color="#e11d48" />,
    iconBg: "#ffe4e6",
    features: [
      "Paid ads (Google, Meta)",
      "Social media management",
      "Email marketing",
      "Content strategy"
    ],
    price: "From $1,200/mo"
  },
  {
    title: "Maintenance & Support",
    description: "Keep your digital products running smoothly with proactive monitoring and dedicated support.",
    icon: <ShieldCheck size={24} color="#16a34a" />,
    iconBg: "#dcfce7",
    features: [
      "24/7 monitoring",
      "Security updates",
      "Performance optimization",
      "Bug fixes & patches"
    ],
    price: "From $500/mo"
  }
];

function Icons() {
  return (
    <div className={styles.servicesGrid}>
      {icons.map((icon, index) => (
        <div className={styles.serviceCard} key={index}>
          <div className={styles.cardTop}>
            <div className={styles.serviceIconBox} style={{ backgroundColor: icon.iconBg }}>
              {icon.icon}
            </div>

            <h3 className={styles.serviceCardTitle}>{icon.title}</h3>
            <p className={styles.serviceCardDesc}>{icon.description}</p>

            <ul className={styles.featureList}>
              {icon.features.map((feature, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={16} className={styles.checkIcon} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.cardFooter}>
            <span className={styles.priceTag}>{icon.price}</span>
            <NavLink to="/contact" href="#quote" className={styles.quoteLink}>
              Get Quote <ArrowRight size={16} />
            </NavLink>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Icons;