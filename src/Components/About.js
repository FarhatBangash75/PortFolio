import React from 'react';
import './About.css';
import { TiltCard, MagneticButton } from './MotionUtils';
import { 
  User, 
  Mail, 
  MapPin, 
  Briefcase, 
  Cpu, 
  Sparkles, 
  ShieldCheck, 
  Terminal, 
  Bot, 
  Network, 
  Workflow, 
  Award,
  Download,
  CheckCircle2
} from 'lucide-react';

const info = [
  { label: 'Full Name', value: 'Farhat Irshad', icon: <User size={18} /> },
  { label: 'Role & Title', value: 'Team Lead & GenAI Engineer', icon: <Award size={18} /> },
  { label: 'Organization', value: 'Virtual Code Tech', icon: <Briefcase size={18} /> },
  { label: 'Email', value: 'farhatirshat4347855@gmail.com', icon: <Mail size={18} /> },
  { label: 'Location', value: 'Peshawar, Pakistan', icon: <MapPin size={18} /> },
  { label: 'Availability', value: 'Open for High-Impact Projects', icon: <ShieldCheck size={18} />, highlight: true },
];

const stats = [
  { number: '10+', label: 'Shipped Systems', sub: 'Production Ready' },
  { number: 'Team Lead', label: 'Virtual Code Tech', sub: 'Engineering Leadership' },
  { number: '100%', label: 'Delivery Track', sub: 'Reliability & Quality' },
  { number: 'GenAI & FullStack', label: 'Dual Specialization', sub: 'Modern Architecture' },
];

const genAiPillars = [
  {
    title: 'Autonomous Multi-Agent Systems',
    desc: 'Engineering cooperative agent swarms, planning loops, recursive tool-calling mechanisms, and human-in-the-loop governance.',
    icon: <Bot size={22} />,
    color: '#38bdf8'
  },
  {
    title: 'Contextual RAG & Vector Architectures',
    desc: 'Dense embeddings, hybrid keyword + semantic search, re-ranking models, chunking heuristics, and Pinecone/MongoDB Atlas Vector engines.',
    icon: <Network size={22} />,
    color: '#a855f7'
  },
  {
    title: 'Enterprise LLM Orchestration',
    desc: 'LangChain & LangGraph chaining, structured JSON outputs, streaming tokens, prompt eval frameworks, and latency optimization.',
    icon: <Workflow size={22} />,
    color: '#06b6d4'
  },
  {
    title: 'Full Stack AI-Native Applications',
    desc: 'Bridging modern React/Next.js interfaces with high-speed asynchronous Python (FastAPI) and Node.js backend microservices.',
    icon: <Terminal size={22} />,
    color: '#10b981'
  }
];

function About() {
  return (
    <div className="ab-root">
      
      {/* Header */}
      <div className="ab-header">
        <div className="ab-badge">
          <Sparkles size={14} />
          <span>Professional Dossier</span>
        </div>
        <h1 className="ab-title">
          Engineering Leadership &amp; <span className="ab-gradient-text">Generative AI</span>
        </h1>
        <p className="ab-subtitle">
          Leading high-velocity software engineering at Virtual Code Tech. Architecting scalable full-stack 
          platforms powered by autonomous LLM workflows and deep learning.
        </p>
      </div>

      <div className="ab-body">

        {/* Left — Narrative & GenAI Pillars */}
        <div className="ab-left">
          
          <div className="ab-narrative-card">
            <h2 className="ab-section-heading">
              <span className="ab-heading-accent">/</span> Professional Profile
            </h2>
            <p className="ab-desc">
              I am a <strong>Full Stack Developer, Generative AI Engineer, and Team Lead at Virtual Code Tech</strong>. 
              My expertise spans the entire software engineering lifecycle — from constructing pixel-perfect, 
              accessible user interfaces to scaling event-driven microservices and production database architectures.
            </p>
            <p className="ab-desc">
              At <strong>Virtual Code Tech</strong>, I spearhead development teams in building robust, high-performance 
              digital ecosystems. I foster an engineering culture anchored in clean code architecture, rapid iteration, 
              and forward-looking design systems.
            </p>
            <p className="ab-desc">
              As an AI practitioner, I specialize in translating state-of-the-art foundation models into reliable enterprise 
              tools. My work integrates <strong>Large Language Models (LLMs)</strong>, autonomous agentic loops, 
              and advanced <strong>Retrieval-Augmented Generation (RAG)</strong> into scalable, production-grade applications.
            </p>
          </div>

          {/* Core Generative AI Pillars */}
          <div className="ab-ai-section">
            <h3 className="ab-section-subheading">
              <Sparkles size={18} className="ab-ai-icon-title" />
              Generative AI &amp; Intelligent Architecture Focus
            </h3>
            
            <div className="ab-pillars-grid">
              {genAiPillars.map((p) => (
                <TiltCard key={p.title} className="ab-pillar-card" maxTilt={6}>
                  <div className="ab-pillar-icon" style={{ color: p.color, background: `${p.color}15`, borderColor: `${p.color}35` }}>
                    {p.icon}
                  </div>
                  <div>
                    <h4 className="ab-pillar-title">{p.title}</h4>
                    <p className="ab-pillar-desc">{p.desc}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>

          {/* Stats Bar */}
          <div className="ab-stats-grid">
            {stats.map((s) => (
              <TiltCard className="ab-stat-box" key={s.label} maxTilt={8}>
                <span className="ab-stat-number">{s.number}</span>
                <span className="ab-stat-label">{s.label}</span>
                <span className="ab-stat-sub">{s.sub}</span>
              </TiltCard>
            ))}
          </div>

        </div>

        {/* Right — Credentials & Quick Bio */}
        <div className="ab-right">
          
          <TiltCard className="ab-cred-card" maxTilt={8}>
            <div className="ab-cred-header">
              <div className="ab-cred-avatar-ring">
                <span className="ab-cred-avatar-initials">FI</span>
              </div>
              <div>
                <h3 className="ab-cred-name">Farhat Irshad</h3>
                <p className="ab-cred-title">Team Lead &amp; GenAI Engineer</p>
                <span className="ab-cred-company">Virtual Code Tech</span>
              </div>
            </div>

            <div className="ab-cred-list">
              {info.map((item) => (
                <div className={`ab-cred-item ${item.highlight ? 'ab-cred-item--highlight' : ''}`} key={item.label}>
                  <div className="ab-cred-item-icon">{item.icon}</div>
                  <div className="ab-cred-item-content">
                    <span className="ab-cred-item-label">{item.label}</span>
                    <span className="ab-cred-item-val">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Resume Download CTA */}
            <div className="ab-cv-cta">
              <a 
                href={`${process.env.PUBLIC_URL || ''}/Farhat_CV.pdf`} 
                download="Farhat_Irshad_CV.pdf"
                className="ab-cv-btn"
              >
                <Download size={18} />
                <span>Download Curriculum Vitae</span>
              </a>
            </div>
          </TiltCard>

          {/* Leadership Highlights Card */}
          <TiltCard className="ab-lead-card" maxTilt={8}>
            <h4 className="ab-lead-heading">
              <ShieldCheck size={18} className="ab-lead-icon" />
              Leadership Highlights
            </h4>
            <ul className="ab-lead-list">
              <li>
                <CheckCircle2 size={16} className="ab-lead-bullet" />
                <span>Mentoring engineers and directing code quality reviews.</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="ab-lead-bullet" />
                <span>Bridging client strategic visions with technical execution.</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="ab-lead-bullet" />
                <span>Standardizing scalable MERN + GenAI production pipelines.</span>
              </li>
            </ul>
          </TiltCard>

        </div>

      </div>

    </div>
  );
}

export default About;
