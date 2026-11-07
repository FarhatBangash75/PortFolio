import React, { useState } from 'react';
import './Skills.css';
import { TiltCard } from './MotionUtils';
import { 
  Code2, 
  Layers, 
  Server, 
  Database as DbIcon, 
  Cpu, 
  Sparkles, 
  Bot, 
  Workflow, 
  Terminal, 
  Smartphone, 
  CheckCircle2,
  Atom,
  Flame,
  Binary
} from 'lucide-react';

const skills = [
  // Generative AI & Agentic AI
  {
    name: 'Generative AI',
    level: 95,
    category: 'AI / GenAI',
    color: '#a855f7',
    icon: <Sparkles size={26} />,
    desc: 'Prompt engineering, custom embeddings, fine-tuning, OpenAI / Anthropic APIs, and multimodal generative architectures.',
    badge: 'Core Focus'
  },
  {
    name: 'LLMs',
    level: 94,
    category: 'AI / GenAI',
    color: '#ec4899',
    icon: <Cpu size={26} />,
    desc: 'Deep integration of Large Language Models (GPT-4o, Claude 3.5, Gemini 1.5/2.0, DeepSeek, Llama 3), token optimization & system prompting.',
    badge: 'Advanced'
  },
  {
    name: 'LangChain',
    level: 90,
    category: 'AI / GenAI',
    color: '#06b6d4',
    icon: <Workflow size={26} />,
    desc: 'Building autonomous chaining workflows, memory buffers, document loaders, vector store retrievers, and LCEL expressions.',
    badge: 'Production'
  },
  {
    name: 'Agentic AI',
    level: 92,
    category: 'AI / GenAI',
    color: '#38bdf8',
    icon: <Bot size={26} />,
    desc: 'Multi-agent frameworks, tool-calling agents, autonomous reasoning loops, human-in-the-loop pipelines, and self-correcting agents.',
    badge: 'Specialist'
  },
  // Frontend
  {
    name: 'React',
    level: 96,
    category: 'Frontend',
    color: '#61dafb',
    icon: <Atom size={26} />,
    desc: 'Modern hooks, custom hook design, Context API, state management, high-performance rendering, and motion UI architecture.',
    badge: 'Expert'
  },
  {
    name: 'Next.js',
    level: 88,
    category: 'Frontend',
    color: '#ffffff',
    icon: <Layers size={26} />,
    desc: 'Server-Side Rendering (SSR), Static Site Generation (SSG), App Router, server actions, and edge runtime optimization.',
    badge: 'Modern'
  },
  {
    name: 'Flutter',
    level: 82,
    category: 'Mobile',
    color: '#02569b',
    icon: <Smartphone size={26} />,
    desc: 'Cross-platform mobile applications for iOS & Android with fluid animations, native bridge integrations, and reactive state.',
    badge: 'Cross-Platform'
  },
  // Backend & Databases
  {
    name: 'Node.js',
    level: 90,
    category: 'Backend',
    color: '#68a063',
    icon: <Server size={26} />,
    desc: 'Event-driven asynchronous microservices, RESTful and GraphQL APIs, WebSockets, background job queues, and security.',
    badge: 'Robust'
  },
  {
    name: 'Express.js',
    level: 89,
    category: 'Backend',
    color: '#94a3b8',
    icon: <Code2 size={26} />,
    desc: 'Clean REST API routing, custom security middleware, JWT authentication, rate limiting, and third-party service webhooks.',
    badge: 'Fast API'
  },
  {
    name: 'Python',
    level: 92,
    category: 'Programming',
    color: '#3776ab',
    icon: <Terminal size={26} />,
    desc: 'Python for AI/ML pipelines, FastAPI, data extraction, algorithmic problem solving, NumPy, Pandas, and automation scripts.',
    badge: 'Primary AI Lang'
  },
  {
    name: 'MongoDB',
    level: 88,
    category: 'Database',
    color: '#47a248',
    icon: <DbIcon size={26} />,
    desc: 'NoSQL schema design, aggregation pipelines, indexing, Atlas Vector Search for AI RAG embeddings, and replication.',
    badge: 'Vector Ready'
  },
  {
    name: 'Firebase',
    level: 85,
    category: 'Database',
    color: '#ffca28',
    icon: <Flame size={26} />,
    desc: 'Firestore real-time databases, Firebase Auth, cloud storage, edge serverless Cloud Functions, and push notifications.',
    badge: 'Real-time'
  },
];

const categories = ['All', 'AI / GenAI', 'Frontend', 'Backend', 'Database', 'Programming', 'Mobile'];

function SkillCard({ skill, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <TiltCard
      className={`sk-cyber-card ${hovered ? 'sk-cyber-card--active' : ''}`}
      maxTilt={12}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        '--card-accent': skill.color,
        animationDelay: `${index * 0.05}s`,
      }}
    >
      <div className="sk-card-glow" />

      <div className="sk-card-head">
        <div 
          className="sk-card-icon"
          style={{
            background: `${skill.color}15`,
            color: skill.color,
            borderColor: `${skill.color}40`,
            boxShadow: `0 0 16px ${skill.color}25`,
          }}
        >
          {skill.icon}
        </div>
        <span className="sk-card-badge" style={{ color: skill.color, borderColor: `${skill.color}40` }}>
          {skill.badge}
        </span>
      </div>

      <div className="sk-card-body">
        <div className="sk-name-row">
          <h3 className="sk-card-title">{skill.name}</h3>
          <span className="sk-pct" style={{ color: skill.color }}>{skill.level}%</span>
        </div>
        <p className="sk-card-desc">{skill.desc}</p>
      </div>

      {/* Futuristic Progress Bar */}
      <div className="sk-progress-track">
        <div 
          className="sk-progress-fill"
          style={{
            width: `${skill.level}%`,
            background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
            boxShadow: `0 0 12px ${skill.color}80`
          }}
        />
      </div>
    </TiltCard>
  );
}

function Skills() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? skills
    : skills.filter(s => s.category === active);

  return (
    <div className="sk-root">
      <div className="sk-header">
        <div className="sk-badge">
          <span className="sk-badge-dot" />
          Technological Mastery &amp; AI Stack
        </div>
        <h1 className="sk-title">
          Skills &amp; <span className="sk-gradient-text">Technologies</span>
        </h1>
        <p className="sk-subtitle">
          Engineered for high performance, autonomous intelligence, and enterprise-grade scale. 
          Leading modern full-stack development and cutting-edge Generative AI at Virtual Code Tech.
        </p>
      </div>

      {/* Category Pills */}
      <div className="sk-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`sk-filter-pill ${active === cat ? 'sk-filter-pill--active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of futuristic 3D tilt cards */}
      <div className="sk-grid">
        {filtered.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </div>
  );
}

export default Skills;
