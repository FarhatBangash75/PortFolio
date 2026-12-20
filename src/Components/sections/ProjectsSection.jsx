import React, { useEffect, useState } from 'react';
import {
  FolderGit2,
  Eye,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from 'lucide-react';
import { GitHubIcon } from '../common/BrandIcons';
import { PROJECTS } from '../../data/portfolioData';
import SectionHeader from '../common/SectionHeader';
import { Reveal, TiltCard } from '../common/MotionUtils';
import './ProjectsSection.css';

const PROJECT_FILTERS = ['All', 'AI & Machine Learning', 'Full-Stack Web', 'Enterprise & UI'];

function ProjectShowcaseModal({ modalState, onClose, onSelectIndex }) {
  const { project, activeIndex } = modalState;
  const screens = project.screens;
  const current = screens[activeIndex];

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % screens.length);
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + screens.length) % screens.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, screens.length, onClose, onSelectIndex]);

  return (
    <div
      className="pj-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Live Preview`}
    >
      <div className="pj-modal" onClick={(e) => e.stopPropagation()}>
        <div className="pj-modal-head">
          <div>
            <span className="pj-modal-eyebrow font-mono">
              {project.num} &bull; {project.category} &bull; Screen {activeIndex + 1} of{' '}
              {screens.length}
            </span>
            <h3 className="pj-modal-title">
              {project.title} — {current.label}
            </h3>
          </div>
          <button
            type="button"
            className="pj-modal-close"
            onClick={onClose}
            aria-label="Close preview modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="pj-modal-stage">
          <img src={current.src} alt={`${project.title} - ${current.label}`} className="pj-modal-img" />

          {screens.length > 1 && (
            <>
              <button
                type="button"
                className="pj-modal-nav pj-modal-nav--prev"
                onClick={() => onSelectIndex((activeIndex - 1 + screens.length) % screens.length)}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="pj-modal-nav pj-modal-nav--next"
                onClick={() => onSelectIndex((activeIndex + 1) % screens.length)}
                aria-label="Next screenshot"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>

        {screens.length > 1 && (
          <div className="pj-modal-thumbs">
            {screens.map((screen, idx) => (
              <button
                key={screen.label}
                type="button"
                className={`pj-modal-thumb ${
                  idx === activeIndex ? 'pj-modal-thumb--active' : ''
                }`}
                onClick={() => onSelectIndex(idx)}
              >
                <img src={screen.src} alt={screen.label} />
                <span>{screen.label}</span>
              </button>
            ))}
          </div>
        )}

        <div className="pj-modal-foot">
          <p className="pj-modal-desc">{project.shortDesc}</p>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pj-btn pj-btn--ghost"
          >
            <GitHubIcon size={16} />
            <span>GitHub Repository</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpenDemo }) {
  const [screenIndex, setScreenIndex] = useState(0);
  const activeScreen = project.screens[screenIndex];

  return (
    <TiltCard
      className="pj-card"
      maxTilt={6}
      style={{ '--pj-accent': project.accent }}
    >
      <div className="pj-media">
        <img
          src={activeScreen.src}
          alt={`${project.title} — ${activeScreen.label}`}
          className="pj-media-img"
          loading="lazy"
        />
        <div className="pj-media-overlay" />

        <span className="pj-cat-chip">{project.badge}</span>
        {project.screens.length > 1 && (
          <span className="pj-screen-count font-mono">
            <Images size={13} />
            <span>{project.screens.length} views</span>
          </span>
        )}

        <button
          type="button"
          className="pj-inspect-trigger"
          onClick={() => onOpenDemo(project, screenIndex)}
          aria-label={`Open live preview for ${project.title}`}
        >
          <Eye size={16} />
          <span>Inspect Preview</span>
        </button>
      </div>

      {project.screens.length > 1 && (
        <div className="pj-screen-switcher" role="tablist" aria-label={`${project.title} views`}>
          {project.screens.map((screen, idx) => (
            <button
              key={screen.label}
              type="button"
              role="tab"
              aria-selected={idx === screenIndex}
              className={`pj-screen-pill ${
                idx === screenIndex ? 'pj-screen-pill--active' : ''
              }`}
              onClick={() => setScreenIndex(idx)}
            >
              {screen.label}
            </button>
          ))}
        </div>
      )}

      <div className="pj-body">
        <div className="pj-meta-row">
          <span className="pj-num font-mono">{project.num}</span>
          <span className="pj-category">{project.category}</span>
        </div>

        <h3 className="pj-title">{project.title}</h3>
        <p className="pj-desc">{project.shortDesc}</p>

        <div className="pj-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="pj-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="pj-actions">
          <button
            type="button"
            className="pj-btn pj-btn--primary"
            onClick={() => onOpenDemo(project, screenIndex)}
          >
            <ExternalLink size={16} />
            <span>Live Demo</span>
          </button>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pj-btn pj-btn--ghost"
          >
            <GitHubIcon size={16} />
            <span>GitHub Repo</span>
          </a>
        </div>
      </div>
    </TiltCard>
  );
}

function ProjectsSection({ compactTop = false }) {
  const [filter, setFilter] = useState('All');
  const [modalState, setModalState] = useState(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className={`section-shell ${compactTop ? 'section-shell--compact' : ''}`}
    >
      {modalState && (
        <ProjectShowcaseModal
          modalState={modalState}
          onClose={() => setModalState(null)}
          onSelectIndex={(idx) =>
            setModalState((prev) => (prev ? { ...prev, activeIndex: idx } : null))
          }
        />
      )}

      <Reveal>
        <SectionHeader
          badge="Portfolio Work"
          icon={<FolderGit2 size={14} />}
          title="Featured"
          highlight="Projects & Systems"
          subtitle="Real-world web applications, enterprise management portals, and AI-powered systems engineered with clean architecture and responsive design."
        />
      </Reveal>

      <Reveal delay={60}>
        <div className="pj-filter-bar" role="tablist" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`pj-filter-btn ${filter === cat ? 'pj-filter-btn--active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="pj-grid">
        {visibleProjects.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 60}>
            <ProjectCard
              project={project}
              onOpenDemo={(proj, idxScreen) =>
                setModalState({ project: proj, activeIndex: idxScreen })
              }
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
