import React from 'react';

function SectionHeader({ badge, icon, title, highlight, subtitle }) {
  return (
    <div className="sec-head">
      {badge && (
        <div className="sec-badge">
          {icon}
          <span>{badge}</span>
        </div>
      )}
      <h2 className="sec-title">
        {title} {highlight && <span className="sec-gradient">{highlight}</span>}
      </h2>
      {subtitle && <p className="sec-subtitle">{subtitle}</p>}
    </div>
  );
}

export default SectionHeader;
