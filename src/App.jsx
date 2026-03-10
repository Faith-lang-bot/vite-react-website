import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from './Components/Navbar/Navbar.jsx';
import Footer from './Footer/Footer.jsx';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Services from './Pages/Services.jsx';
import Portifolio from './Pages/Portifolio.jsx';
import Contact from './Pages/Contact.jsx';
import Login from './Pages/Login.jsx'
import Signup from './Pages/Signup.jsx';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Default route redirects to /home */}
          <Route path="/" element={<Navigate to="/home" />} />
          
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portifolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;