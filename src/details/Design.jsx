import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBar from './NavBar';
import './Design.css';

const Design = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'midnight';
  });
  const [showWhyHire, setShowWhyHire] = useState(false);

  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <div className="portfolio-canvas" data-theme={theme}>
      {/* Fixed Navbar: Solid at top, semi-transparent on scroll */}
      <NavBar theme={theme} setTheme={setTheme} />

      {/* Background Animated Ambience */}
      <div className="canvas-bg-decorations" aria-hidden="true">
        <div className="moving-shape orb-1" />
        <div className="moving-shape orb-2" />
        <div className="moving-shape orb-3" />
      </div>

      {/* Full-Width Main Content */}
      <div className="portfolio-body-wrapper">
        {children}
      </div>

      {/* Floating "Why Hire Ravi?" Button */}
      <button
        type="button"
        className="why-hire-fab"
        onClick={() => setShowWhyHire(true)}
        aria-label="Why Hire Ravi?"
      >
        💡 Why Hire Ravi?
      </button>

      {/* Popup Modal */}
      {showWhyHire && (
        <div className="why-hire-overlay" onClick={() => setShowWhyHire(false)}>
          <div className="why-hire-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="why-hire-close"
              onClick={() => setShowWhyHire(false)}
              aria-label="Close popup"
            >
              ×
            </button>
            <span className="why-hire-badge">Quick Pitch</span>
            <h3>Why Hire Ravi?</h3>
            <ul className="why-hire-list">
              <li>5+ years in DevOps, Cloud Integration &amp; Telecom platforms (Nokia / Infosys).</li>
              <li>Hands-on Kubernetes, Red Hat OpenShift, Helm 3, AWS &amp; GitOps CI/CD.</li>
              <li>Zero-downtime MOP authoring, CBUR backups &amp; DR automation.</li>
              <li>Proven database tuning (40% faster queries) &amp; cross-timezone SLA support.</li>
              <li>NCC 'C' Certificate &amp; Senior Under Officer (SUO) leadership.</li>
            </ul>
            <Link to="/Cv" className="why-hire-cta" onClick={() => setShowWhyHire(false)}>
              View CV &amp; MOP →
            </Link>
          </div>
        </div>
      )}

      {/* Always-Visible Centered Fixed Footer (Desktop & Mobile) */}
      <footer className="portfolio-footer-fixed">
        <div className="footer-center-group">
          <span className="footer-copy">
            <Link
              to="/admin"
              style={{ color: 'inherit', textDecoration: 'none', cursor: 'default' }}
              aria-label="Copyright"
            >
              ©
            </Link>{' '}
            2026 Thota Ravi Kumar
          </span>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/ThotaRaviKumar" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/kumara-ravi-27" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://www.instagram.com/kumara_ravi_27/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Design;