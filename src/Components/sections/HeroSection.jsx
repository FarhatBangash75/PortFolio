import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Mail,
  MessageCircle,
  Briefcase,
  Sparkles,
  Bot,
  Code2,
  Cpu,
  Layers,
} from 'lucide-react';
import { GitHubIcon } from '../common/BrandIcons';
import { PROFILE } from '../../data/portfolioData';
import { MagneticButton, TiltCard } from '../common/MotionUtils';
import { scrollToSection } from '../layout/Navbar';
import './HeroSection.css';

function HeroSection() {
  const navigate = useNavigate();
  const location = useLocation();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.roles[roleIndex];
    let timer;

    if (!isDeleting) {
      if (displayed.length < currentRole.length) {
        timer = setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, 48);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2100);
      }
    } else if (displayed.length > 0) {
      timer = setTimeout(() => {
        setDisplayed(displayed.slice(0, -1));
      }, 26);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-inner">
        {/* Left Column */}
        <div className="hero-content">
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            <span>Team Lead @ {PROFILE.organization}</span>
            <span className="hero-pill-sep">&bull;</span>
            <span>Open to Opportunities</span>
          </div>

          <p className="hero-intro font-mono">Hello, I&apos;m</p>

          <h1 className="hero-name">
            Farhat <span className="hero-name-gradient">Irshad</span>
          </h1>

          <p className="hero-headline">{PROFILE.headline}</p>

          <div className="hero-typing-bar" aria-live="polite">
            <span className="hero-typing-prefix font-mono">&gt;_</span>
            <span className="hero-typing-text font-mono">{displayed}</span>
            <span className="hero-caret" aria-hidden="true" />
          </div>

          <p className="hero-bio">{PROFILE.heroBio}</p>

          {/* Primary Actions */}
          <div className="hero-cta-row">
            <MagneticButton
              className="hero-btn hero-btn--primary"
              onClick={() => scrollToSection('contact', navigate, location.pathname)}
            >
              <Briefcase size={17} />
              <span>Hire Me</span>
              <ArrowRight size={16} className="hero-btn-arrow" />
            </MagneticButton>

            <MagneticButton
              className="hero-btn hero-btn--secondary"
              onClick={() => scrollToSection('projects', navigate, location.pathname)}
            >
              <Layers size={17} />
              <span>View Projects</span>
            </MagneticButton>

            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="hero-btn hero-btn--ghost"
            >
              <Download size={17} />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social & Direct Links */}
          <div className="hero-socials">
            <span className="hero-socials-label">Connect:</span>
            <div className="hero-social-links">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-chip"
                aria-label="GitHub Profile"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hero-social-chip"
                aria-label="Send Email via Gmail"
              >
                <Mail size={16} />
                <span>Gmail</span>
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-chip hero-social-chip--wa"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column — Portrait Showcase */}
        <div className="hero-visual">
          <TiltCard className="hero-portrait-card" maxTilt={8}>
            <div className="hero-portrait-glow" aria-hidden="true" />
            <div className="hero-portrait-frame">
              <img
                src={PROFILE.portrait}
                alt="Farhat Irshad — Software Engineer, Agentic AI Developer, Generative AI Engineer, Full-Stack Developer"
                className="hero-portrait-img"
              />
              <div className="hero-portrait-fade" />
            </div>

            <div className="hero-float-chip hero-float-chip--top">
              <Bot size={16} className="hero-chip-icon-sky" />
              <div>
                <span className="hero-chip-title">Agentic &amp; GenAI</span>
                <span className="hero-chip-sub">LLMs &bull; RAG &bull; MCP</span>
              </div>
            </div>

            <div className="hero-float-chip hero-float-chip--bottom">
              <Code2 size={16} className="hero-chip-icon-violet" />
              <div>
                <span className="hero-chip-title">Full-Stack MERN</span>
                <span className="hero-chip-sub">React &bull; Node &bull; MongoDB</span>
              </div>
            </div>

            <div className="hero-portrait-footer">
              <div className="hero-pf-item">
                <Cpu size={15} />
                <span>AI Systems</span>
              </div>
              <span className="hero-pf-dot" />
              <div className="hero-pf-item">
                <Sparkles size={15} />
                <span>Virtual Code Tech</span>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
