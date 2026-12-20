import React, { useState } from 'react';
import {
  Cpu,
  BrainCircuit,
  Bot,
  Sparkles,
  Network,
  Workflow,
  PlugZap,
  Globe,
  Atom,
  Server,
  Code2,
  Database,
  Layers,
  Webhook,
  Terminal,
  Monitor,
  HardDrive,
  Wrench,
  SlidersHorizontal,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import SectionHeader from '../common/SectionHeader';
import { Reveal, TiltCard } from '../common/MotionUtils';
import './SkillsSection.css';

const SKILL_ICON_MAP = {
  'Artificial Intelligence Engineering': <BrainCircuit size={20} />,
  'Agentic AI Development': <Bot size={20} />,
  'Generative AI Development': <Sparkles size={20} />,
  'Machine Learning': <SlidersHorizontal size={20} />,
  'Deep Learning': <Cpu size={20} />,
  'Large Language Models (LLMs)': <Network size={20} />,
  'Retrieval-Augmented Generation (RAG)': <Database size={20} />,
  'AI Agents and Automation': <Workflow size={20} />,
  'Model Context Protocol (MCP)': <PlugZap size={20} />,
  'HTML, CSS, JavaScript': <Globe size={20} />,
  'React.js': <Atom size={20} />,
  'Node.js': <Server size={20} />,
  'Express.js': <Code2 size={20} />,
  MongoDB: <HardDrive size={20} />,
  'MERN Stack Development': <Layers size={20} />,
  'REST API Development': <Webhook size={20} />,
  'Python Programming': <Terminal size={20} />,
  'Desktop Application Development': <Monitor size={20} />,
  'Database Management': <Database size={20} />,
  'Software Engineering': <Wrench size={20} />,
};

const CATEGORY_ICON_MAP = {
  ai: <BrainCircuit size={18} />,
  fullstack: <Layers size={18} />,
  other: <Terminal size={18} />,
};

function SkillsSection({ compactTop = false }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="skills"
      className={`section-shell ${compactTop ? 'section-shell--compact' : ''}`}
    >
      <Reveal>
        <SectionHeader
          badge="Skills & Expertise"
          icon={<Cpu size={14} />}
          title="Technical Stack &"
          highlight="AI Capabilities"
          subtitle="Structured across Agentic & Generative AI engineering, MERN full-stack web architecture, and foundational software development."
        />
      </Reveal>

      {/* Category Filter Tabs */}
      <Reveal delay={60}>
        <div className="sk-filter-bar" role="tablist" aria-label="Skill Categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            className={`sk-filter-btn ${activeFilter === 'all' ? 'sk-filter-btn--active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat.id}
              className={`sk-filter-btn ${activeFilter === cat.id ? 'sk-filter-btn--active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {CATEGORY_ICON_MAP[cat.id]}
              <span>{cat.shortTitle}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {/* Grouped Categories */}
      <div className="sk-categories">
        {visibleCategories.map((category, catIdx) => (
          <Reveal key={category.id} delay={catIdx * 70}>
            <div className="sk-category-block">
              <div className="sk-category-head">
                <div className="sk-category-title-row">
                  <div
                    className="sk-category-icon"
                    style={{
                      color: category.accent,
                      background: `${category.accent}18`,
                      borderColor: `${category.accent}38`,
                    }}
                  >
                    {CATEGORY_ICON_MAP[category.id]}
                  </div>
                  <div>
                    <h3 className="sk-category-title">{category.title}</h3>
                    <p className="sk-category-desc">{category.description}</p>
                  </div>
                </div>
                <span className="sk-category-count font-mono">
                  {category.skills.length} Skills
                </span>
              </div>

              <div className="sk-cards-grid">
                {category.skills.map((skill) => (
                  <TiltCard
                    key={skill.name}
                    className="sk-card"
                    maxTilt={6}
                    style={{ '--sk-accent': category.accent }}
                  >
                    <div className="sk-card-top">
                      <div
                        className="sk-card-icon"
                        style={{
                          color: category.accent,
                          background: `${category.accent}16`,
                          borderColor: `${category.accent}35`,
                        }}
                      >
                        {SKILL_ICON_MAP[skill.name] || <Code2 size={20} />}
                      </div>
                      <span
                        className="sk-card-tier"
                        style={{
                          color: category.accent,
                          borderColor: `${category.accent}35`,
                          background: `${category.accent}10`,
                        }}
                      >
                        {skill.tier}
                      </span>
                    </div>

                    <h4 className="sk-card-name">{skill.name}</h4>
                    <p className="sk-card-desc">{skill.desc}</p>

                    <div className="sk-meter" aria-label={`${skill.name} capability level`}>
                      {[1, 2, 3, 4].map((segment) => (
                        <span
                          key={segment}
                          className={`sk-meter-seg ${
                            segment <= skill.level ? 'sk-meter-seg--filled' : ''
                          }`}
                          style={
                            segment <= skill.level
                              ? {
                                  background: category.accent,
                                  boxShadow: `0 0 10px ${category.accent}60`,
                                }
                              : undefined
                          }
                        />
                      ))}
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
