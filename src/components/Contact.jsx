import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight, Send, CheckCircle, AlertCircle } from 'lucide-react';

// ── EmailJS credentials ──────────────────────────────────────────────────────
// Follow the setup steps in README to get these three values from emailjs.com
const EMAILJS_SERVICE_ID  = 'service_l1k2aag';
const EMAILJS_TEMPLATE_ID = 'template_jx6930d';
const EMAILJS_PUBLIC_KEY  = '8_wnThBR2x9LYsJmU';
// ────────────────────────────────────────────────────────────────────────────

const EMAIL    = 'sirleemmuhammad18@gmail.com';
const WHATSAPP = '+254798157303';
const LOCATION = 'Kenya (Remote & On-site)';

const SERVICES_LIST = [
  'Professional Website Development',
  'Business Management System',
  'E-Commerce / Online Store',
  'Database & Backend Development',
  'Data / Reporting Dashboard',
  'Website Maintenance & Support',
  'Other / Not Sure Yet',
];

export default function Contact({ triggerToast }) {
  const [copiedEmail, setCopiedEmail]   = useState(false);
  const [form, setForm]                 = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [sending, setSending]           = useState(false);
  const [status, setStatus]             = useState(null); // 'success' | 'error'

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopiedEmail(true);
    triggerToast('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Guard: remind user to add EmailJS credentials if still using placeholders
    if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
      alert('⚠️  EmailJS is not yet configured.\n\nOpen Contact.jsx and replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, and YOUR_PUBLIC_KEY with your EmailJS credentials.\n\nSee the README for step-by-step instructions.');
      return;
    }

    setSending(true);
    setStatus(null);

    // Template variables — these map to {{variable}} placeholders in your EmailJS template
    const templateParams = {
      from_name:    form.name,
      from_email:   form.email,
      company:      form.company || 'Not specified',
      service:      form.service,
      message:      form.message,
      to_email:     EMAIL,
      reply_to:     form.email,
    };

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setSending(false);
        setStatus('success');
        setForm({ name: '', email: '', company: '', service: '', message: '' });
        triggerToast('Enquiry sent! We will respond within 24 hours.');
        setTimeout(() => setStatus(null), 6000);
      })
      .catch((err) => {
        console.error('EmailJS error:', err);
        setSending(false);
        setStatus('error');
        triggerToast('Something went wrong. Please try again or email us directly.');
        setTimeout(() => setStatus(null), 6000);
      });
  };

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container">
        <div className="contact-grid">

          {/* ── Left: Info ── */}
          <div className="contact-info">
            <div>
              <p className="section-label">Get In Touch</p>
              <h2 className="section-title">Start Your Project</h2>
              <p className="contact-tagline">
                Tell us about your business and what you need. We will review your request and respond within 24 hours with a clear proposal.
              </p>
            </div>

            <div className="contact-items">
              <button className="contact-item" onClick={copyEmail}>
                <Mail size={18} />
                <div>
                  <strong>Email</strong>
                  {EMAIL}
                  &nbsp;&nbsp;{copiedEmail
                    ? <Check size={13} style={{ color: '#10b981', display: 'inline' }} />
                    : <Copy size={13} style={{ display: 'inline', opacity: 0.5 }} />}
                </div>
              </button>

              <a className="contact-item" href={`https://wa.me/${WHATSAPP.replace('+', '')}`} target="_blank" rel="noopener noreferrer">
                <Phone size={18} />
                <div>
                  <strong>WhatsApp</strong>
                  {WHATSAPP}
                </div>
              </a>

              <div className="contact-item" style={{ cursor: 'default' }}>
                <MapPin size={18} />
                <div>
                  <strong>Location</strong>
                  {LOCATION}
                </div>
              </div>
            </div>

            <div style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '20px',
              borderLeft: '3px solid var(--accent)',
            }}>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '12px' }}>
                <strong style={{ color: 'var(--text)', display: 'block', marginBottom: '4px' }}>About Our Developer</strong>
                BMS TECHS is led by <strong>Salim Mohamed Mwamkoba</strong>, a software developer with 3+ years building full-stack web applications, management systems, and APIs for businesses across Kenya.
              </p>
              <a
                href="https://salim-mwamkoba.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-secondary)' }}
              >
                View Developer Portfolio <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div>
              <h3>Send an Enquiry</h3>
              <p>Fill in the form and we will get back to you within 24 hours.</p>
            </div>

            {/* Success banner */}
            {status === 'success' && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
                borderRadius: 'var(--radius-sm)', padding: '12px 16px',
                color: '#10b981', fontSize: '0.875rem', fontWeight: 500,
              }}>
                <CheckCircle size={18} />
                Enquiry sent! We will respond within 24 hours.
              </div>
            )}

            {/* Error banner */}
            {status === 'error' && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: 'var(--radius-sm)', padding: '12px 16px',
                color: '#ef4444', fontSize: '0.875rem', fontWeight: 500,
              }}>
                <AlertCircle size={18} />
                Something went wrong. Email us directly at {EMAIL}
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label>Your Name *</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="e.g. Salim mohd"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="your@email.com"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Company / Organisation</label>
              <input
                className="form-input"
                type="text"
                placeholder="Your business name (optional)"
                value={form.company}
                onChange={e => setForm({ ...form, company: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Service Needed *</label>
              <select
                className="form-select"
                required
                value={form.service}
                onChange={e => setForm({ ...form, service: e.target.value })}
              >
                <option value="">Select a service...</option>
                {SERVICES_LIST.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Project Details *</label>
              <textarea
                className="form-textarea"
                placeholder="Describe what you need. What does your business do? What problem should the website or software solve?"
                required
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button
              className="btn btn-primary"
              type="submit"
              disabled={sending}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {sending
                ? 'Sending...'
                : <><Send size={16} /> Send Enquiry</>
              }
            </button>

            <p style={{ fontSize: '0.76rem', color: 'var(--text-dim)', textAlign: 'center' }}>
              We respond within 24 hours · No spam · No obligation
            </p>
          </form>

        </div>
      </div>
    </section>
  );
}
