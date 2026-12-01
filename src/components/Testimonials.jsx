import React from 'react';
import { testimonials } from '../data/siteData';

export default function Testimonials() {
  return (
    <section className="testimonials-section section-padding">
      <div className="container">
        <div className="section-head section-head-center">
          <p className="section-label">Client Feedback</p>
          <h2 className="section-title">What Clients Say</h2>
          <p className="section-desc">We build long-term relationships with our clients through quality, reliability, and clear communication.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="quote-mark">"</div>
              <p>{t.text}</p>
              <div className="testimonial-author">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
