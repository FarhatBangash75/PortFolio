import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../Components/sections/HeroSection';
import AboutSection from '../Components/sections/AboutSection';
import SkillsSection from '../Components/sections/SkillsSection';
import ProjectsSection from '../Components/sections/ProjectsSection';
import ContactSection from '../Components/sections/ContactSection';

function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state && location.state.scrollTo;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }, [location.state]);

  return (
    <>
      <HeroSection />
      <div className="section-divider" aria-hidden="true" />
      <AboutSection />
      <div className="section-divider" aria-hidden="true" />
      <SkillsSection />
      <div className="section-divider" aria-hidden="true" />
      <ProjectsSection />
      <div className="section-divider" aria-hidden="true" />
      <ContactSection />
    </>
  );
}

export default HomePage;
