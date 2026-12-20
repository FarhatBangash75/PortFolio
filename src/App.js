import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import AmbientBackground from './Components/common/AmbientBackground';
import Navbar from './Components/layout/Navbar';
import Footer from './Components/layout/Footer';
import HomePage from './pages/HomePage';
import AboutSection from './Components/sections/AboutSection';
import SkillsSection from './Components/sections/SkillsSection';
import ProjectsSection from './Components/sections/ProjectsSection';
import ContactSection from './Components/sections/ContactSection';
import { PROFILE } from './data/portfolioData';
import './App.css';

function App() {
  return (
    <div className="app-main-layout">
      <AmbientBackground />
      <Navbar />

      <main className="app-page-wrapper">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutSection compactTop />} />
          <Route path="/About" element={<AboutSection compactTop />} />
          <Route path="/skills" element={<SkillsSection compactTop />} />
          <Route path="/Skills" element={<SkillsSection compactTop />} />
          <Route path="/projects" element={<ProjectsSection compactTop />} />
          <Route path="/Project" element={<ProjectsSection compactTop />} />
          <Route path="/contact" element={<ContactSection compactTop />} />
          <Route path="/Contacts" element={<ContactSection compactTop />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <a
        href={PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat with Farhat Irshad on WhatsApp"
        title="Chat on WhatsApp (+92 307 5981461)"
      >
        <MessageCircle size={20} />
        <span className="floating-whatsapp-label">WhatsApp</span>
      </a>
    </div>
  );
}

export default App;
