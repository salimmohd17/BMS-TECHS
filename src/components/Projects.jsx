import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/siteData';

export default function Projects() {
  return (
    <section id="projects" className="projects-section section-padding">
      <div className="container">
        <div className="section-head">
          <p className="section-label">Our Work</p>
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-desc">Real solutions delivered for real businesses. Each project is built to solve a specific operational challenge.</p>
        </div>

        <div className="projects-grid">
          {projects.map(p => (
            <div className="project-card" key={p.id}>
              <div className="project-meta">
                <span className="project-category">{p.category}</span>
                <span className={`project-status${p.status === 'Demo' ? ' demo' : ''}`}>{p.status}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-stack">
                {p.stack.map(t => (
                  <span className="stack-tag" key={t}>{t}</span>
                ))}
              </div>
              {p.link !== '#' && (
                <a className="project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                  View Live Project <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '16px' }}>
            Interested in what we can build for you?
          </p>
          <a className="btn btn-primary" href="#contact">
            Start Your Project <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
