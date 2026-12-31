import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBar from './NavBar';
import './Design.css';

const Design = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'midnight' || !saved ? 'dark' : saved;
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

        {/* Space Motion Theme: Twinkling Stars + Orbiting Planet */}
        {theme === 'space' && (
          <>
            <div className="space-stars" />
            <div className="space-planet-system">
              <div className="space-planet" />
              <div className="space-orbit-ring">
                <div className="space-moon" />
              </div>
            </div>
          </>
        )}

        {/* Snow Theme: Gently Falling Snowflakes */}
        {theme === 'snow' && (
          <div className="snow-container">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className="snowflake"
                style={{
                  left: `${(i * 4.3) % 100}%`,
                  animationDuration: `${6 + (i % 7) * 1.4}s`,
                  animationDelay: `${(i % 6) * -1.5}s`,
                  fontSize: `${10 + (i % 4) * 5}px`,
                  opacity: 0.35 + (i % 5) * 0.12,
                }}
              >
                ❄
              </span>
            ))}
          </div>
        )}

        {/* Aurora Theme: Flowing Northern Lights Waves */}
        {theme === 'aurora' && (
          <div className="aurora-waves">
            <div className="aurora-wave wave-1" />
            <div className="aurora-wave wave-2" />
            <div className="aurora-wave wave-3" />
          </div>
        )}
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
            <span className="why-hire-badge">Highlights</span>
            <h3>Why Hire Ravi?</h3>
            <ul className="why-hire-list">
              <li>
                <strong>5+ Years Experience:</strong> DevOps, Cloud Integration, Kubernetes, OpenShift &amp; AWS.
              </li>
              <li>
                <strong>Reliable Deployments:</strong> Zero-downtime CI/CD, GitOps, Helm 3 &amp; air-gapped registries.
              </li>
              <li>
                <strong>Leadership Qualities:</strong> Onboarding new joiners, guiding runbooks &amp; NCC SUO discipline.
              </li>
              <li>
                <strong>Client Communication:</strong> Clear cross-timezone coordination (USA, Spain, Germany).
              </li>
              <li>
                <strong>Multi-Client Exposure:</strong> Delivered for Nokia (telecom) &amp; ICICI Bank (global banking).
              </li>
            </ul>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
              <Link to="/skills" className="why-hire-cta" onClick={() => setShowWhyHire(false)}>
                Skills &amp; MOPs →
              </Link>
              <Link
                to="/Cv"
                className="why-hire-cta"
                style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                onClick={() => setShowWhyHire(false)}
              >
                Resume →
              </Link>
            </div>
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