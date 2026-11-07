import React, { useState, useEffect } from 'react';
import './Headers.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  User, 
  Cpu, 
  Layers, 
  Send, 
  Sparkles, 
  Menu, 
  X, 
  Terminal 
} from 'lucide-react';
import { MagneticButton } from './MotionUtils';

const navLinks = [
  { label: 'Overview',  path: '/',         icon: <Home size={17} /> },
  { label: 'Dossier',   path: '/About',    icon: <User size={17} /> },
  { label: 'Tech Stack', path: '/Skills',   icon: <Cpu size={17} /> },
  { label: 'Projects',  path: '/Project',  icon: <Layers size={17} /> },
  { label: 'Contact',   path: '/Contacts', icon: <Send size={17} /> },
];

function Headers() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 20);
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleNav = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Scroll Progress Bar with Futuristic Neon Gradient */}
      <div className="nav-progress-glow" style={{ width: `${progress}%` }} />

      <header className={`nav-root ${scrolled ? 'nav-root--scrolled' : ''}`}>
        <div className="nav-inner">

          {/* ── Brand Logo ── */}
          <div className="nav-brand" onClick={() => handleNav('/')}>
            <div className="nav-brand-avatar">
              <span className="nav-avatar-glow" />
              <Terminal size={18} className="nav-avatar-icon" />
            </div>
            <div className="nav-brand-text">
              <span className="nav-brand-name">
                Farhat <span className="nav-brand-accent">Irshad</span>
              </span>
              <span className="nav-brand-title">Team Lead &bull; GenAI Engineer</span>
            </div>
          </div>

          {/* ── Desktop Navigation Links ── */}
          <nav className="nav-links">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <button
                  key={link.path}
                  className={`nav-link ${active ? 'nav-link--active' : ''}`}
                  onClick={() => handleNav(link.path)}
                >
                  <span className="nav-link-icon">{link.icon}</span>
                  <span>{link.label}</span>
                  {active && <span className="nav-link-indicator" />}
                </button>
              );
            })}
          </nav>

          {/* ── Right Actions ── */}
          <div className="nav-right">
            <div className="nav-status-pill">
              <span className="nav-status-dot" />
              <span className="nav-status-text">Available</span>
            </div>

            <MagneticButton className="nav-cta-btn" onClick={() => handleNav('/Contacts')}>
              <Sparkles size={15} />
              <span>Initiate Contact</span>
            </MagneticButton>

            <button
              className="nav-mobile-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation drawer"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>

        {/* ── Mobile Cyber Drawer ── */}
        <div className={`nav-drawer ${menuOpen ? 'nav-drawer--open' : ''}`}>
          <div className="nav-drawer-header">
            <div className="nav-drawer-title">Navigation Hub</div>
            <span className="nav-drawer-sub">Virtual Code Tech</span>
          </div>

          <div className="nav-drawer-links">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <button
                  key={link.path}
                  className={`nav-drawer-link ${active ? 'nav-drawer-link--active' : ''}`}
                  onClick={() => handleNav(link.path)}
                >
                  <span className="nav-drawer-icon">{link.icon}</span>
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>

          <div className="nav-drawer-footer">
            <MagneticButton className="nav-drawer-cta" onClick={() => handleNav('/Contacts')}>
              <Sparkles size={16} />
              <span>Let's Build Something Great</span>
            </MagneticButton>
          </div>
        </div>
      </header>
    </>
  );
}

export default Headers;
