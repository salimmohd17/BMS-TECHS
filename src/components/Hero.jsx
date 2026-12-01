import React from 'react';
import { ArrowUpRight, Globe, LayoutDashboard, Database } from 'lucide-react';
import { stats } from '../data/siteData';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        {/* Left: Content */}
        <div className="hero-content">
         

          <h1 className="hero-title">
            Building Digital Solutions.<br />
            <em>Empowering Businesses.</em>
          </h1>

          <p className="hero-lead">
            <strong>BMS TECHS</strong> delivers professional websites, custom business software, and management systems tailored to your operations — for businesses in Kenya and worldwide.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#services">
              Explore Services <ArrowUpRight size={17} />
            </a>
            <a className="btn btn-secondary" href="#projects">
              View Our Work
            </a>
            <a className="btn btn-outline" href="#contact">
              Get a Free Quote
            </a>
          </div>

          <div className="hero-stats">
            {stats.map((s, i) => (
              <div className="stat-item" key={i}>
                <span className="stat-val">{s.value}</span>
                <span className="stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Company Card */}
        <div className="company-card">
          <div className="card-logo-block">
            <img
              src="/BMS%20TECHS%20LOGO.jpg"
              alt="BMS TECHS"
              className="card-logo"
            />
            <div className="card-logo-info">
              <h3>BMS TECHS</h3>
              <p>Technology Solutions Company</p>
            </div>
          </div>

          <div className="card-services">
            <div className="card-service-item">
              <Globe size={16} />
              Professional Website Development
            </div>
            <div className="card-service-item">
              <LayoutDashboard size={16} />
              Business Management Systems
            </div>
            <div className="card-service-item">
              <Database size={16} />
              Backend & Database Development
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--accent-glow)', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px', borderLeft: '3px solid var(--accent)' }}>
            <strong style={{ color: 'var(--accent-secondary)', display: 'block', marginBottom: '4px' }}>Our Mission</strong>
            To empower businesses with modern digital tools that drive growth, efficiency, and competitive advantage.
          </div>

          <div className="card-footer-tags">
            <span>React</span>
            <span>Node.js</span>
            <span>MySQL</span>
            <span>PHP</span>
            <span>REST APIs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
