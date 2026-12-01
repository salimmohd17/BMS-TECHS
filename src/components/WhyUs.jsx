import React from 'react';
import { Zap, Shield, MessageCircle, TrendingUp } from 'lucide-react';
import { whyUs } from '../data/siteData';

const ICONS = { Zap, Shield, MessageCircle, TrendingUp };

export default function WhyUs() {
  return (
    <section id="why-us" className="section-padding">
      <div className="container">
        <div className="section-head section-head-center">
          <p className="section-label">Why Choose Us</p>
          <h2 className="section-title">The BMS TECHS Difference</h2>
          <p className="section-desc">We compete on communication, reliable delivery, clean code, and clear documentation — not just price.</p>
        </div>

        <div className="why-grid">
          {whyUs.map(item => {
            const Icon = ICONS[item.icon] || Zap;
            return (
              <div className="why-card" key={item.title}>
                <div className="why-icon"><Icon size={22} /></div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
