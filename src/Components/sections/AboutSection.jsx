import React from 'react';
import {
  User,
  Briefcase,
  Mail,
  MapPin,
  ShieldCheck,
  GraduationCap,
  Download,
  Bot,
  Sparkles,
  Layers,
  Terminal,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import { ABOUT_DATA, PROFILE } from '../../data/portfolioData';
import SectionHeader from '../common/SectionHeader';

import { Reveal, TiltCard } from '../common/MotionUtils';
import './AboutSection.css';

const FOCUS_ICONS = [
  <Bot size={20} key="bot" />,
  <Sparkles size={20} key="sparkles" />,
  <Layers size={20} key="layers" />,
  <Terminal size={20} key="terminal" />,
];

function AboutSection({ compactTop = false }) {
  return (
    <section
      id="about"
      className={`section-shell ${compactTop ? 'section-shell--compact' : ''}`}
    >
      <Reveal>
        <SectionHeader
          badge="About Me"
          icon={<User size={14} />}
          title="Software Engineering &"
          highlight="AI Development"
          subtitle={ABOUT_DATA.subtitle}
        />
      </Reveal>

      <div className="ab-grid">
        {/* Left Column: Narrative + Core Focus Areas + Experience Timeline */}
        <div className="ab-main-col">
          <Reveal delay={60}>
            <div className="ab-panel">
              <h3 className="ab-panel-title">Background &amp; Engineering Philosophy</h3>
              <div className="ab-paragraphs">
                {ABOUT_DATA.paragraphs.map((text, idx) => (
                  <p key={idx} className="ab-paragraph">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="ab-focus-grid">
              {ABOUT_DATA.focusAreas.map((area, idx) => (
                <TiltCard key={area.title} className="ab-focus-card" maxTilt={6}>
                  <div
                    className="ab-focus-icon"
                    style={{
                      color: area.accent,
                      background: `${area.accent}18`,
                      borderColor: `${area.accent}35`,
                    }}
                  >
                    {FOCUS_ICONS[idx]}
                  </div>
                  <h4 className="ab-focus-title">{area.title}</h4>
                  <p className="ab-focus-desc">{area.desc}</p>
                </TiltCard>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="ab-panel">
              <h3 className="ab-panel-title">Experience, Training &amp; Education</h3>
              <div className="ab-timeline">
                {ABOUT_DATA.backgroundHighlights.map((item) => (
                  <div key={item.title} className="ab-timeline-item">
                    <div className="ab-timeline-dot" />
                    <div className="ab-timeline-content">
                      <div className="ab-timeline-top">
                        <h4 className="ab-timeline-title">{item.title}</h4>
                        <span className="ab-timeline-period font-mono">{item.period}</span>
                      </div>
                      <p className="ab-timeline-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Profile Snapshot Card */}
        <div className="ab-side-col">
          <Reveal delay={100}>
            <TiltCard className="ab-profile-card" maxTilt={6}>
              <div className="ab-profile-top">
                <div className="ab-profile-avatar">
                  <img src={PROFILE.portrait} alt={PROFILE.name} />
                </div>
                <div>
                  <h3 className="ab-profile-name">{PROFILE.name}</h3>
                  <p className="ab-profile-role">{PROFILE.roleTitle}</p>
                  <span className="ab-profile-org">{PROFILE.organization}</span>
                </div>
              </div>

              <div className="ab-meta-list">
                <div className="ab-meta-item">
                  <Briefcase size={16} className="ab-meta-icon" />
                  <div>
                    <span className="ab-meta-label">Primary Roles</span>
                    <span className="ab-meta-val">
                      Software Engineer, Agentic AI &amp; GenAI, Full-Stack
                    </span>
                  </div>
                </div>

                <div className="ab-meta-item">
                  <GraduationCap size={16} className="ab-meta-icon" />
                  <div>
                    <span className="ab-meta-label">Education</span>
                    <span className="ab-meta-val">
                      B.S. Software Engineering (Sarhad University)
                    </span>
                  </div>
                </div>

                <div className="ab-meta-item">
                  <Mail size={16} className="ab-meta-icon" />
                  <div>
                    <span className="ab-meta-label">Gmail</span>
                    <a href={`mailto:${PROFILE.email}`} className="ab-meta-link">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="ab-meta-item">
                  <Phone size={16} className="ab-meta-icon" />
                  <div>
                    <span className="ab-meta-label">Phone / WhatsApp</span>
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ab-meta-link"
                    >
                      {PROFILE.phoneInternational}
                    </a>
                  </div>
                </div>

                <div className="ab-meta-item">
                  <MapPin size={16} className="ab-meta-icon" />
                  <div>
                    <span className="ab-meta-label">Location</span>
                    <span className="ab-meta-val">{PROFILE.location}</span>
                  </div>
                </div>

                <div className="ab-meta-item ab-meta-item--status">
                  <ShieldCheck size={16} className="ab-meta-icon" />
                  <div>
                    <span className="ab-meta-label">Status</span>
                    <span className="ab-meta-val ab-meta-val--green">{PROFILE.availability}</span>
                  </div>
                </div>
              </div>

              <a
                href={PROFILE.cvPath}
                download={PROFILE.Farhat_Ullah_CV}
                className="ab-cv-btn"
              >
                <Download size={17} />
                <span>Download CV (PDF)</span>
              </a>
            </TiltCard>
          </Reveal>

          <Reveal delay={180}>
            <div className="ab-principles-card">
              <h4 className="ab-principles-title">Engineering Focus</h4>
              <ul className="ab-principles-list">
                <li>
                  <CheckCircle2 size={16} />
                  <span>Clean, modular MERN &amp; Python system architecture</span>
                </li>
                <li>
                  <CheckCircle2 size={16} />
                  <span>Grounded RAG pipelines &amp; tool-using AI agents</span>
                </li>
                <li>
                  <CheckCircle2 size={16} />
                  <span>Responsive, accessible UI paired with secure REST APIs</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
