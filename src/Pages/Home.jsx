import React from 'react'
import Hero from '../Components/Home/Hero.jsx'
import Statistics from '../Components/Home/Statistics.jsx'
import Work from '../Components/Home/Work.jsx'
import Reviews from '../Components/Home/Reviews.jsx'
import Build from '../Components/Home/Build.jsx'

function Home() {

  const worksData = [
    {
      title:"Creative Design",
      description:"Stunning visuals and interfaces that captivate your audience and reflect your brand identity.",    
      color:"#5d46ff",
      icon:"Palette"
    },

     {
      title:"Web Development",
      description:"Fast, responsive, and scalable web applications built with modern technologies.",    
      color:"#5d46ff",
      icon:"Code"
    },

     {
      title:"Analytics & SEO",
      description:"Data-driven strategies to grow your visibility and understand your users better.",    
      color:"#5d46ff",
      icon:"BarChart3"
    },

    {
      title:"Digital Marketing",
      description:"Targeted campaigns across channels to reach the right people at the right time.",    
      color:"#5d46ff",
      icon:"Megaphone"
    },
  ];
  
  return (
    <div>
      <Hero/>
      <Statistics/>
      <Work works={worksData}/>
      <Reviews/>
      <Build/>
    </div>
  );
}

export default Home;