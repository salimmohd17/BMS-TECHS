import React from 'react';
import { processSteps } from '../data/siteData';

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">How We Work</span>
          <h2 className="section-title">From Idea to Live Production</h2>
          <p className="section-subtitle">
            A transparent, four-step engineering workflow designed to deliver reliable software on schedule.
          </p>
        </div>

        <div className="services-grid">
          {processSteps.map((item) => (
            <div key={item.step} className="service-card">
              <div className="service-icon" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                {item.step}
              </div>
              <h3 className="service-title">{item.title}</h3>
              <p className="service-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
