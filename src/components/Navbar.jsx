import React, { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Why BMS', href: '#why-us' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="nav-logo">
          <img
            src="/BMS%20TECHS%20LOGO.jpg"
            alt="BMS TECHS"
            className="nav-logo-icon"
          />
          <span className="nav-logo-text">BMS <span>TECHS</span></span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map(item => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li className="nav-cta">
            <a href="#contact">Get a Quote</a>
          </li>
        </ul>

        <div className="nav-controls">
          <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div style={{
          background: 'var(--card-bg)',
          borderTop: '1px solid var(--border)',
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}>
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{
                padding: '10px 12px',
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                borderRadius: 'var(--radius-sm)',
                display: 'block',
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            style={{
              marginTop: '8px',
              padding: '10px 12px',
              background: 'var(--accent)',
              color: '#fff',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textAlign: 'center',
            }}
          >
            Get a Quote
          </a>
        </div>
      )}
    </nav>
  );
}
