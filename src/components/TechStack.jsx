import React from 'react';
import { techStack } from '../data/siteData';

export default function TechStack() {
  return (
    <section id="stack" className="section-padding">
      <div className="container">
        <div className="section-head section-head-center">
          <p className="section-label">Technologies</p>
          <h2 className="section-title">Our Technology Stack</h2>
          <p className="section-desc">We build with modern, proven technologies trusted by companies worldwide.</p>
        </div>
        <div className="tech-grid">
          {techStack.map(t => (
            <span className="tech-pill" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
