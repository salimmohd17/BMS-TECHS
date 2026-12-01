import React from 'react';
import { Globe, LayoutDashboard, ShoppingCart, Database, BarChart3, Wrench } from 'lucide-react';
import { services } from '../data/siteData';

const ICONS = { Globe, LayoutDashboard, ShoppingCart, Database, BarChart3, Wrench };

export default function Services() {
  return (
    <section id="services" className="services-section section-padding">
      <div className="container">
        <div className="section-head">
          <p className="section-label">What We Build</p>
          <h2 className="section-title">Our Services</h2>
          <p className="section-desc">From your first website to a complete business management platform — we build digital solutions that work for your specific needs.</p>
        </div>

        <div className="services-grid">
          {services.map(svc => {
            const Icon = ICONS[svc.icon] || Globe;
            return (
              <div className="service-card" key={svc.id}>
                <span className="service-id">{svc.id}</span>
                <div className="service-icon">
                  <Icon size={22} />
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
                <div className="service-features">
                  {svc.features.map(f => (
                    <div className="service-feature" key={f}>
                      <span className="feature-dot"></span>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
