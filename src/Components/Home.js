import React, { useEffect, useState } from 'react';
import './Home.css';
import Farhat from './Farhat.jpeg';
import { useNavigate } from 'react-router-dom';
import { TiltCard, MagneticButton } from './MotionUtils';
import { 
  Terminal, 
  Cpu, 
  Sparkles, 
  ArrowRight, 
  Briefcase, 
  FolderGit2, 
  Award,
  Layers,
  Bot,
  BrainCircuit,
  Code2,
  Database
} from 'lucide-react';

const roles = [
  'Full Stack Developer',
  'Generative AI Engineer',
  'Team Lead @ Virtual Code Tech',
  'LLM & Agentic AI Specialist'
];

function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
      } else {
        timeout = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <div className="hm-root">
      <div className="hm-inner">

        {/* ── Left content ── */}
        <div className="hm-left">

          {/* Futuristic Status Badge */}
          <div className="hm-status-chip">
            <span className="hm-status-pulse">
              <span className="hm-status-ping" />
              <span className="hm-status-core" />
            </span>
            <span className="hm-status-org">Team Lead @ Virtual Code Tech</span>
            <span className="hm-status-sep">/</span>
            <span className="hm-status-sub">AI &amp; Full Stack</span>
          </div>

          <div className="hm-greeting-row">
            <Terminal size={18} className="hm-term-icon" />
            <p className="hm-greeting">System Online &bull; Welcome</p>
          </div>

          <h1 className="hm-name">
            Farhat <span className="hm-gradient-text">Irshad</span>
          </h1>

          {/* Animated role with terminal styling */}
          <div className="hm-role-wrap">
            <span className="hm-role-prefix">&gt;</span>
            <span className="hm-role">{displayed}</span>
            <span className="hm-caret">_</span>
          </div>

          <p className="hm-desc">
            Architecting next-generation intelligent applications. As a{' '}
            <strong className="hm-bold-tag">Full Stack Developer</strong> and{' '}
            <strong className="hm-bold-tag">Generative AI Engineer</strong>, I lead high-performance 
            engineering teams at <strong className="hm-bold-corp">Virtual Code Tech</strong>, 
            turning complex LLM architectures, Autonomous Agents, and cloud ecosystems into 
            world-class digital products.
          </p>

          {/* Stats Glass Cards */}
          <div className="hm-stats">
            <TiltCard className="hm-stat-card" maxTilt={8}>
              <div className="hm-stat-icon-wrap">
                <FolderGit2 size={20} className="hm-stat-icon" />
              </div>
              <div className="hm-stat-info">
                <span className="hm-stat-n">10+</span>
                <span className="hm-stat-l">Production Apps</span>
              </div>
            </TiltCard>

            <TiltCard className="hm-stat-card" maxTilt={8}>
              <div className="hm-stat-icon-wrap">
                <Award size={20} className="hm-stat-icon" />
              </div>
              <div className="hm-stat-info">
                <span className="hm-stat-n">Team Lead</span>
                <span className="hm-stat-l">Virtual Code Tech</span>
              </div>
            </TiltCard>

            <TiltCard className="hm-stat-card" maxTilt={8}>
              <div className="hm-stat-icon-wrap">
                <BrainCircuit size={20} className="hm-stat-icon" />
              </div>
              <div className="hm-stat-info">
                <span className="hm-stat-n">GenAI &amp; LLM</span>
                <span className="hm-stat-l">Agentic RAG Workflows</span>
              </div>
            </TiltCard>
          </div>

          {/* Action Buttons */}
          <div className="hm-btns">
            <MagneticButton className="hm-btn hm-btn--primary" onClick={() => navigate('/Project')}>
              <span>Explore Projects</span>
              <ArrowRight size={17} className="hm-btn-arr" />
            </MagneticButton>

            <MagneticButton className="hm-btn hm-btn--secondary" onClick={() => navigate('/Contacts')}>
              <Briefcase size={16} className="hm-btn-icon-sub" />
              <span>Get In Touch</span>
            </MagneticButton>
          </div>

        </div>

        {/* ── Right — Futuristic Profile ── */}
        <div className="hm-right">
          <TiltCard className="hm-avatar-card" maxTilt={14}>
            
            {/* Cyber Halo Animated Borders */}
            <div className="hm-cyber-halo" />
            <div className="hm-cyber-halo-outer" />

            <div className="hm-photo-inner">
              <img src={Farhat} alt="Farhat Irshad - Team Lead & AI Engineer" className="hm-photo" />
              <div className="hm-photo-scanline" />
              <div className="hm-photo-overlay" />
            </div>

            {/* Orbiting Tech Icons */}
            <div className="hm-orbit-node hm-orbit--1" title="Generative AI">
              <Sparkles size={18} />
            </div>
            <div className="hm-orbit-node hm-orbit--2" title="Full Stack Web">
              <Code2 size={18} />
            </div>
            <div className="hm-orbit-node hm-orbit--3" title="LLM & Agentic AI">
              <Bot size={18} />
            </div>
            <div className="hm-orbit-node hm-orbit--4" title="Cloud & Databases">
              <Database size={18} />
            </div>

            {/* Floating Glass Badges */}
            <div className="hm-badge hm-badge--tl">
              <div className="hm-badge-indicator" />
              <span>Team Lead @ Virtual Code Tech</span>
            </div>

            <div className="hm-badge hm-badge--br">
              <Cpu size={16} className="hm-badge-icon-genai" />
              <span>Agentic AI &amp; Full Stack</span>
            </div>

          </TiltCard>
        </div>

      </div>
    </div>
  );
}

export default Home;
