import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import './NavBar.css';

const THEME_OPTIONS = [
  { id: 'dark', label: '🌙 Dark' },
  { id: 'light', label: '☀️ Light' },
  { id: 'snow', label: '❄️ Snow' },
  { id: 'space', label: '🪐 Space Motion' },
  { id: 'aurora', label: '🌌 Aurora' },
];

const NavBar = ({ theme, setTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Switch to semi-transparent only when scrolled down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close theme dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={`portfolio-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <NavLink to="/" className="nav-brand">
        Thota Ravi Kumar
      </NavLink>

      <nav className="nav-center" aria-label="Primary Navigation">
        <ul className="nav-menu">
          <li>
            <NavLink to="/" end className="nav-link">
              About Me
            </NavLink>
          </li>
          <li>
            <NavLink to="/Skills" className="nav-link">
              Skills
            </NavLink>
          </li>
          <li>
            <NavLink to="/Cv" className="nav-link">
              CV
            </NavLink>
          </li>
          <li>
            <NavLink to="/Contact" className="nav-link">
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Single Compact Theme Button (Top-Right) */}
      <div className="nav-theme-wrapper" ref={dropdownRef}>
        <button
          type="button"
          className="nav-theme-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Choose Theme"
        >
          🎨 <span>Theme</span>
        </button>

        {menuOpen && (
          <div className="nav-theme-dropdown" role="menu">
            {THEME_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="menuitem"
                className={`nav-theme-option ${theme === opt.id ? 'active' : ''}`}
                onClick={() => {
                  setTheme(opt.id);
                  setMenuOpen(false);
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBar;