import React, { useState } from 'react'
import styles from "./Image.module.css"

function Image() {

const [activeCategory, setActiveCategory] = useState("All");

const techImage = "https://images.unsplash.com/photo-1734441996803-6fe7d41491db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHRlY2hub2xvZ3klMjBsYXB0b3B8ZW58MXx8fHwxNzcyNzg2OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080";
const mobileImage = "https://images.unsplash.com/photo-1627757818592-ce2649563a6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBwb3J0Zm9saW98ZW58MXx8fHwxNzcyNzExMTg5fDA&ixlib=rb-4.1.0&q=80&w=1080";
const brandImage = "https://images.unsplash.com/photo-1649000808933-1f4aac7cad9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGxvZ28lMjBkZXNpZ24lMjBwcm9qZWN0fGVufDF8fHx8MTc3Mjc4NjkxN3ww&ixlib=rb-4.1.0&q=80&w=1080";
const ecommImage = "https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBvbmxpbmUlMjBzaG9wcGluZyUyMHdlYnNpdGV8ZW58MXx8fHwxNzcyNzg2NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080";

const projects = [
{
image: techImage,
category: "Web Development",
title: "NovaTech Platform",
description: "A full-stack SaaS dashboard for a B2B analytics company with real-time data visualizations.",
year: "2025",
color: "blue"
},

{
image: mobileImage,
category: "Mobile App",
title: "Bloom Mobile App",
description: "A wellness tracking app for iOS and Android with personalized coaching features.",
year: "2025",
color: "pink"
},

{
image: brandImage,
category: "Branding",
title: "Vantage Brand Identity",
description: "Complete brand identity overhaul for a fintech startup, from logo to full design system.",
year: "2025",
color: "orange"
},

{
image: ecommImage,
category: "Web Development",
title: "MarketPlace eCommerce",
description: "A high-conversion e-commerce storefront with custom CMS and checkout experience.",
year: "2025",
color: "blue"
},

{
image: techImage,
category: "UI/UX Design",
title: "Luma Design System",
description: "An end-to-end design system for a media company's suite of digital products.",
year: "2025",
color: "purple"
},

{
image: mobileImage,
category: "Mobile App",
title: "BuildRight App",
description: "A project management mobile app for construction teams with offline-first capabilities.",
year: "2025",
color: "pink"
}
];

const categories = [
"All",
"Web Development",
"Mobile App",
"Branding",
"UI/UX Design"
];

const filteredProjects =
activeCategory === "All"
? projects
: projects.filter(project => project.category === activeCategory);

return (
<section className={styles.imageContainer}>

<div className={styles.filterNav}>
{categories.map((cat, i) => (
<button
key={i}
onClick={() => setActiveCategory(cat)}
className={activeCategory === cat ? styles.activeFilter : styles.filterBtn}
>
{cat}
</button>
))}
</div>

<div className={styles.imageContent}>
{filteredProjects.map((project, index) => (
<div className={styles.projectItem} key={index}>

<div className={styles.imageWrapper}>
<img src={project.image} alt={project.title} className={styles.projectImg}/>
</div>

<div className={styles.badgeRow}>
<span className={`${styles.categoryBadge} ${styles[project.color]}`}>
{project.category}
</span>

<span className={styles.yearText}>{project.year}</span>
</div>

<h1 className={styles.projectTitle}>{project.title}</h1>
<p className={styles.projectDescription}>{project.description}</p>

</div>
))}
</div>

</section>
)
}

export default Image