import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/siteData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">FAQ</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Clear answers about our timelines, deployment, payments, and ongoing support.
          </p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="service-card"
                style={{ padding: '1.25rem 1.5rem', cursor: 'pointer' }}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  <h3 className="service-title" style={{ margin: 0, fontSize: '1.05rem' }}>
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={20}
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </div>
                {isOpen && (
                  <p className="service-desc" style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
