import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  User,
  Cpu,
  FolderGit2,
  Mail,
  Menu,
  X,
  ArrowUpRight,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { MagneticButton } from '../common/MotionUtils';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', path: '/', icon: <Home size={16} /> },
  { id: 'about', label: 'About', path: '/about', icon: <User size={16} /> },
  { id: 'skills', label: 'Skills', path: '/skills', icon: <Cpu size={16} /> },
  { id: 'projects', label: 'Projects', path: '/projects', icon: <FolderGit2 size={16} /> },
  { id: 'contact', label: 'Contact', path: '/contact', icon: <Mail size={16} /> },
];

export function scrollToSection(sectionId, navigate, pathname) {
  const scrollTarget = () => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (pathname !== '/') {
    navigate('/', { state: { scrollTo: sectionId } });
    setTimeout(scrollTarget, 90);
  } else {
    scrollTarget();
  }
}

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 18);
      setProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);

      if (location.pathname === '/') {
        const offset = top + 140;
        let current = 'hero';
        NAV_ITEMS.forEach((item) => {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= offset) {
            current = item.id;
          }
        });
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    const p = location.pathname.toLowerCase();
    if (p === '/about') setActiveSection('about');
    else if (p === '/skills') setActiveSection('skills');
    else if (p === '/projects' || p === '/project') setActiveSection('projects');
    else if (p === '/contact' || p === '/contacts') setActiveSection('contact');
    else setActiveSection('hero');
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleItemClick = (item) => {
    setMenuOpen(false);
    setActiveSection(item.id);
    scrollToSection(item.id, navigate, location.pathname);
  };

  return (
    <>
      <div className="nav-progress-bar" style={{ width: `${progress}%` }} aria-hidden="true" />

      <header className={`nav-root ${scrolled ? 'nav-root--scrolled' : ''}`}>
        <div className="nav-inner">
          <a
            href="#hero"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              handleItemClick(NAV_ITEMS[0]);
            }}
            aria-label="Farhat Irshad Home"
          >
            <div className="nav-brand-mark">
              <Terminal size={18} />
            </div>
            <div className="nav-brand-copy">
              <span className="nav-brand-name">
                Farhat <span className="nav-brand-accent">Irshad</span>
              </span>
              <span className="nav-brand-sub">Software &amp; AI Engineer</span>
            </div>
          </a>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                  onClick={() => handleItemClick(item)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="nav-link-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="nav-actions">
            <div className="nav-availability" title={PROFILE.availability}>
              <span className="nav-availability-dot" />
              <span>Available</span>
            </div>

            <MagneticButton
              className="nav-hire-btn"
              onClick={() => handleItemClick(NAV_ITEMS[4])}
            >
              <span>Hire Me</span>
              <ArrowUpRight size={15} />
            </MagneticButton>

            <button
              type="button"
              className="nav-mobile-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className={`nav-mobile-drawer ${menuOpen ? 'nav-mobile-drawer--open' : ''}`}>
          <nav className="nav-mobile-links" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-mobile-link ${isActive ? 'nav-mobile-link--active' : ''}`}
                  onClick={() => handleItemClick(item)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            className="nav-mobile-cta"
            onClick={() => handleItemClick(NAV_ITEMS[4])}
          >
            <span>Hire Me / Discuss a Project</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </header>
    </>
  );
}

export default Navbar;
