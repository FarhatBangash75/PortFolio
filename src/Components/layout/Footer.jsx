import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Terminal,
  Mail,
  MessageCircle,
  ArrowUp,
  Download,
  MapPin,
} from 'lucide-react';
import { GitHubIcon } from '../common/BrandIcons';
import { PROFILE } from '../../data/portfolioData';
import { scrollToSection } from './Navbar';
import './Footer.css';

const QUICK_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills & Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="ft-root">
      <div className="ft-inner">
        <div className="ft-grid">
          {/* Brand Column */}
          <div className="ft-brand-col">
            <div className="ft-brand-row">
              <div className="ft-brand-mark">
                <Terminal size={18} />
              </div>
              <div>
                <h3 className="ft-brand-name">{PROFILE.name}</h3>
                <p className="ft-brand-role">{PROFILE.headline}</p>
              </div>
            </div>
            <p className="ft-bio">
              Team Lead at {PROFILE.organization}. Designing scalable full-stack platforms,
              Generative AI solutions, RAG systems, and autonomous AI agent workflows.
            </p>
            <div className="ft-location">
              <MapPin size={14} />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="ft-col">
            <h4 className="ft-col-title">Navigation</h4>
            <ul className="ft-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    className="ft-link-btn"
                    onClick={() => scrollToSection(link.id, navigate, location.pathname)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Resources */}
          <div className="ft-col">
            <h4 className="ft-col-title">Connect Directly</h4>
            <div className="ft-contact-list">
              <a href={`mailto:${PROFILE.email}`} className="ft-contact-link">
                <Mail size={16} />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ft-contact-link ft-contact-link--wa"
              >
                <MessageCircle size={16} />
                <span>WhatsApp: {PROFILE.phoneInternational}</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ft-contact-link"
              >
                <GitHubIcon size={16} />
                <span>github.com/farhatbangash75</span>
              </a>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="ft-contact-link"
              >
                <Download size={16} />
                <span>Download Curriculum Vitae (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <p className="ft-copy">
            &copy; {year} {PROFILE.name}. Built with React &amp; Node.js.
          </p>
          <button
            type="button"
            className="ft-top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
