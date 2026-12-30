import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavBar.css';

const NavBar = () => {
  return (
    <header className="portfolio-navbar">
      <NavLink to="/" className="nav-brand">
        Thota Ravi Kumar
      </NavLink>

      <nav aria-label="Primary Navigation">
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
    </header>
  );
};

export default NavBar;