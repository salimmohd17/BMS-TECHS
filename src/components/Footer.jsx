import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const NAV_LINKS = {
  Services: ['Website Development', 'Management Systems', 'E-Commerce', 'Backend Development', 'Dashboards', 'Maintenance'],
  Company: ['About BMS TECHS', 'Our Projects', 'Technology Stack', 'Client Testimonials'],
  Contact: ['Send an Enquiry', 'WhatsApp', 'Email Us', 'Developer Portfolio'],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* Portfolio link banner */}
      <div className="portfolio-banner">
        <p>
          BMS TECHS is built and operated by{' '}
          <a href="https://salim-mwamkoba.netlify.app" target="_blank" rel="noopener noreferrer">
            Salim Mohamed Mwamkoba
          </a>{' '}
          — Full-Stack Developer, Kenya.
        </p>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="nav-logo">
                <img
                  src="/BMS%20TECHS%20LOGO.jpg"
                  alt="BMS TECHS"
                  className="nav-logo-icon"
                />
                <span className="nav-logo-text">BMS <span>TECHS</span></span>
              </div>
              <p>Building Digital Solutions. Empowering Businesses.</p>
              <p style={{ marginTop: 8, fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                Professional website development and custom software solutions for businesses in Kenya and worldwide.
              </p>
            </div>

            {/* Links */}
            {Object.entries(NAV_LINKS).map(([heading, items]) => (
              <div className="footer-col" key={heading}>
                <h4>{heading}</h4>
                <ul className="footer-links">
                  {items.map(item => (
                    <li key={item}>
                      <a href="#contact">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <span>© {year} BMS TECHS. All rights reserved.</span>
            <span>
              Developer portfolio:{' '}
              <a href="https://salim-mwamkoba.netlify.app" target="_blank" rel="noopener noreferrer">
                salim-mwamkoba.netlify.app <ArrowUpRight size={12} style={{ display: 'inline' }} />
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
