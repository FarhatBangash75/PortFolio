import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Home from './Components/Home';
import About from './Components/About';
import Project from './Components/Projects';
import Contacts from './Components/Contacts';
import Skills from './Components/Skills';
import Headers from './Components/Headers';
import FuturisticBackground from './Components/FuturisticBackground';
import CustomCursor from './Components/CustomCursor';
import './App.css';

function App() {
  const location = useLocation();

  return (
    <div className="app-main-layout">
      {/* Interactive Cyber Background Canvas & Light Beams */}
      <FuturisticBackground />

      {/* Futuristic Desktop Custom Cursor */}
      <CustomCursor />

      {/* Navigation Bar */}
      <Headers />

      {/* Dynamic Page Container with Route Transitions */}
      <main className="app-page-wrapper" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Skills" element={<Skills />} />
          <Route path="/Project" element={<Project />} />
          <Route path="/Contacts" element={<Contacts />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
