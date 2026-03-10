import React from 'react'
import Hero from '../Components/About/Hero.jsx'
import Mission from '../Components/About/Mission.jsx'
import Values from '../Components/About/Values.jsx'
import Team from '../Components/About/Team.jsx'
function About() {

  const valuesData = [
    {
      title:"Passion-Driven",
      description:"We pour genuine care into every project, treating your goals as if they were our own.",
      bgColor: "#fff1f2", // Soft pink
      iconColor: "#e11d48", // Rose red
      icon:"Heart"
    },

     {
      title:"Innovation First",
      description:"We stay ahead of trends and bring fresh thinking to every challenge we encounter.",
      bgColor: "#fffbeb", // Soft amber
    iconColor: "#d97706", // Amber
      icon:"Lightbulb"
    },

     {
      title:"People Centered",
      description:"Great relationships are the foundation of great work. We put people at the heart of everything.",
      bgColor: "#eff6ff", // Soft blue
    iconColor: "#2563eb", // Blue
      icon:"Users"
    },

     {
      title:"Excellence Always",
      description:"We hold ourselves to the highest standards and never settle for anything less than exceptional.",
      bgColor: "#f0fdf4", // Soft green
    iconColor: "#16a34a" ,// Green
      icon:"Award"
    },
  ]
  return (
    <div>
      <Hero/>
      <Mission/>
      <Values values={valuesData}/>
      <Team/>
    </div>
  );
}

export default About;