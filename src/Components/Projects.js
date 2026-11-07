import React, { useState, useEffect } from 'react';
import './Project.css';
import { TiltCard, MagneticButton } from './MotionUtils';
import { 
  ExternalLink, 
  GitFork, 
  Layers, 
  Eye, 
  Sparkles, 
  ArrowUpRight, 
  X, 
  ChevronRight, 
  ChevronLeft 
} from 'lucide-react';

import Forest_login from '../Components/Forest_login.png';
import Forest_graph_pics from '../Components/Forest_graph_pics.png';
import Forest_dashboard_Forms from '../Components/Forest_dashboard_Forms.png';
import Forest_dashbord_grah from '../Components/Forest_dashboard_grah.png';
import Forest_dashboard_minpage from '../Components/Forest_dashbord_minpage.png';
import Shoba_bazer_main_pics from '../Components/Shoba_bazer_main_pics.png';
import Shoba_bazer_overmainpage from '../Components/Shoba_bazer_overmainpage.png';
import Shoba_pazer from '../Components/Shoba_pazer_login.png';
import WSSC_swat_Login from '../Components/WSSC_swat_Login.png';
import WSSC_SWAT_main from '../Components/WSSC_SWAT_main.png';
import Bill_law_Firm from '../Components/Bill_law-Firm.png';
import Bills_law_firm from '../Components/Bills_law_firm.png';
import Medicin_AI from '../Components/Medicin_AI.png';
import AI_based_plant_detection from '../Components/AI_based_plant_detection.png';

const projects = [
  {
    id: 1,
    num: '01',
    title: 'Forest Management Dashboard',
    category: 'Full Stack & Analytics',
    shortDesc: 'A comprehensive forestry monitoring and analytical platform featuring real-time biometric metrics, tree health tracking, geographic forms, and live data telemetry for environmental teams.',
    tags: ['React', 'Node.js', 'Chart.js', 'Express', 'MongoDB'],
    accent: '#10b981',
    github: 'https://github.com/farhatbangash75',
    live: 'https://farhatbangash75.github.io/PortFolio/#/Project',
    screens: [
      { label: 'Main Overview Dashboard', src: Forest_dashboard_minpage },
      { label: 'Login Authentication Portal', src: Forest_login },
      { label: 'Graph Analytics Engine', src: Forest_graph_pics },
      { label: 'Data Management Forms', src: Forest_dashboard_Forms },
      { label: 'Ecosystem Graphs', src: Forest_dashbord_grah },
    ],
  },
  {
    id: 2,
    num: '02',
    title: 'Medicine AI Healthcare Platform',
    category: 'Generative AI & LLM',
    shortDesc: 'An intelligent medical assistant powered by deep learning and natural language processing, delivering clinical symptom triage, drug-interaction evaluation, and tailored healthcare insights.',
    tags: ['Generative AI', 'Python', 'LLMs', 'Prompt Engineering', 'React'],
    accent: '#06b6d4',
    github: 'https://github.com/farhatbangash75',
    live: 'https://farhatbangash75.github.io/PortFolio/#/Project',
    screens: [
      { label: 'AI Diagnostic Interface', src: Medicin_AI },
    ],
  },
  {
    id: 3,
    num: '03',
    title: 'AI Plant Species & Disease Detection',
    category: 'Computer Vision & AI',
    shortDesc: 'State-of-the-art computer vision platform diagnosing foliar diseases and identifying agricultural plant specimens with convolutional neural networks and instant remediation guides.',
    tags: ['Computer Vision', 'PyTorch/TensorFlow', 'Deep Learning', 'FastAPI'],
    accent: '#84cc16',
    github: 'https://github.com/farhatbangash75',
    live: 'https://farhatbangash75.github.io/PortFolio/#/Project',
    screens: [
      { label: 'Computer Vision Detection Console', src: AI_based_plant_detection },
    ],
  },
  {
    id: 4,
    num: '04',
    title: 'Shoba Bazaar E-Commerce Ecosystem',
    category: 'Full Stack Marketplace',
    shortDesc: 'High-throughput multi-vendor digital commerce marketplace featuring secure JWT authentication, responsive catalogue browsing, real-time cart state, and merchant order management.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
    accent: '#f59e0b',
    github: 'https://github.com/farhatbangash75',
    live: 'https://farhatbangash75.github.io/PortFolio/#/Project',
    screens: [
      { label: 'Marketplace Showcase', src: Shoba_bazer_main_pics },
      { label: 'Product Explorer Page', src: Shoba_bazer_overmainpage },
      { label: 'Vendor Secure Portal', src: Shoba_pazer },
    ],
  },
  {
    id: 5,
    num: '05',
    title: 'WSSC Swat Enterprise Utility System',
    category: 'Enterprise Admin Panel',
    shortDesc: 'Mission-critical administrative management portal for the Water Supply & Sanitation Company, handling consumer utility billing, staff permissioning, and regional operational workflows.',
    tags: ['React', 'Enterprise UI', 'Role Auth', 'PostgreSQL'],
    accent: '#3b82f6',
    github: 'https://github.com/farhatbangash75',
    live: 'https://farhatbangash75.github.io/PortFolio/#/Project',
    screens: [
      { label: 'Main Operational Command Center', src: WSSC_SWAT_main },
      { label: 'Administrative Portal Login', src: WSSC_swat_Login },
    ],
  },
  {
    id: 6,
    num: '06',
    title: "Bill's Legal Consultancy Firm",
    category: 'Corporate Web UI',
    shortDesc: 'Sophisticated digital web presence for a premier legal counsel agency, featuring practice area dossiers, partner profiles, and automated consultation booking pipelines.',
    tags: ['React', 'Modern UI/UX', 'Glassmorphism', 'Responsive'],
    accent: '#a855f7',
    github: 'https://github.com/farhatbangash75',
    live: 'https://farhatbangash75.github.io/PortFolio/#/Project',
    screens: [
      { label: 'Corporate Front Page', src: Bill_law_Firm },
      { label: 'Practice Areas & Dossier', src: Bills_law_firm },
    ],
  },
];

/* ── High-Tech Modal Lightbox ────────────────────────────────── */
function Lightbox({ screens, activeIndex, onClose, onChangeIndex }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % screens.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + screens.length) % screens.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, screens.length, onClose, onChangeIndex]);

  const current = screens[activeIndex];

  return (
    <div className="pj-lightbox" onClick={onClose}>
      <div className="pj-lb-modal" onClick={(e) => e.stopPropagation()}>
        <div className="pj-lb-header">
          <div className="pj-lb-info">
            <span className="pj-lb-num">{activeIndex + 1} / {screens.length}</span>
            <span className="pj-lb-title">{current.label}</span>
          </div>
          <button className="pj-lb-close" onClick={onClose} aria-label="Close Preview">
            <X size={20} />
          </button>
        </div>

        <div className="pj-lb-viewport">
          <img src={current.src} alt={current.label} className="pj-lb-image" />
          
          {screens.length > 1 && (
            <>
              <button
                className="pj-lb-nav pj-lb-nav--prev"
                onClick={() => onChangeIndex((activeIndex - 1 + screens.length) % screens.length)}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                className="pj-lb-nav pj-lb-nav--next"
                onClick={() => onChangeIndex((activeIndex + 1) % screens.length)}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {screens.length > 1 && (
          <div className="pj-lb-thumbs">
            {screens.map((s, idx) => (
              <button
                key={idx}
                className={`pj-lb-thumb-btn ${idx === activeIndex ? 'pj-lb-thumb-btn--active' : ''}`}
                onClick={() => onChangeIndex(idx)}
              >
                <img src={s.src} alt={s.label} className="pj-lb-thumb-img" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpenLightbox }) {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const currentScreen = project.screens[activeScreenIndex];

  return (
    <TiltCard
      className="pj-cyber-card"
      maxTilt={8}
      style={{ '--pj-accent': project.accent }}
    >
      <div className="pj-card-glow-bar" />

      {/* Screen Preview Container */}
      <div className="pj-img-box">
        <img
          src={currentScreen.src}
          alt={currentScreen.label}
          className="pj-img"
        />
        <div className="pj-img-gradient-overlay" />

        {/* View Fullscreen Overlay Trigger */}
        <button
          className="pj-img-inspect-btn"
          onClick={() => onOpenLightbox(project.screens, activeScreenIndex)}
        >
          <Eye size={18} />
          <span>Interactive Preview</span>
        </button>

        {/* Category Tag */}
        <div className="pj-cat-badge">
          {project.category}
        </div>
      </div>

      {/* Gallery Selector Pills if project has multiple screens */}
      {project.screens.length > 1 && (
        <div className="pj-screen-tabs">
          {project.screens.map((sc, idx) => (
            <button
              key={idx}
              className={`pj-tab-pill ${idx === activeScreenIndex ? 'pj-tab-pill--active' : ''}`}
              onClick={() => setActiveScreenIndex(idx)}
            >
              {sc.label}
            </button>
          ))}
        </div>
      )}

      {/* Card Content */}
      <div className="pj-card-body">
        <div className="pj-card-top-row">
          <span className="pj-number">{project.num}</span>
          <div className="pj-card-actions">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="pj-action-btn"
              title="GitHub Source"
            >
              <GitFork size={17} />
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="pj-action-btn pj-action-btn--primary"
              title="Live Demo"
            >
              <ExternalLink size={17} />
            </a>
          </div>
        </div>

        <h3 className="pj-title">{project.title}</h3>
        <p className="pj-desc">{project.shortDesc}</p>

        {/* Tech Badges */}
        <div className="pj-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="pj-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}

function Projects() {
  const [lightboxData, setLightboxData] = useState(null);

  const handleOpenLightbox = (screens, activeIndex) => {
    setLightboxData({ screens, activeIndex });
  };

  const handleCloseLightbox = () => {
    setLightboxData(null);
  };

  const handleChangeIndex = (newIndex) => {
    setLightboxData((prev) => ({ ...prev, activeIndex: newIndex }));
  };

  return (
    <div className="pj-root">
      {/* Lightbox Modal */}
      {lightboxData && (
        <Lightbox
          screens={lightboxData.screens}
          activeIndex={lightboxData.activeIndex}
          onClose={handleCloseLightbox}
          onChangeIndex={handleChangeIndex}
        />
      )}

      {/* Page Header */}
      <div className="pj-header">
        <div className="pj-badge">
          <Sparkles size={14} />
          <span>Curated Portfolio</span>
        </div>
        <h1 className="pj-heading">
          Featured <span className="pj-gradient-text">Engineering Projects</span>
        </h1>
        <p className="pj-subtitle">
          From production full-stack systems to intelligent deep learning and Generative AI engines. 
          Built with robust architectures, high precision, and fluid user experiences.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="pj-grid">
        {projects.map((proj) => (
          <ProjectCard
            key={proj.id}
            project={proj}
            onOpenLightbox={handleOpenLightbox}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;
