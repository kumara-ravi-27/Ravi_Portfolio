import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';

import Design from '../details/Design';
import NavBar from '../details/NavBar';
import AboutMe from '../details/AboutMe';
import Education from '../details/Education';
import Skills from '../details/Skills';
import Projects from '../details/Projects';
import Cv from '../details/Cv';
import Contact from '../details/Contact';
import Privacy from '../details/Privacy';
import Admin from '../details/Admin';

const AboutCombined = () => (
  <>
    <AboutMe />
    <Education />
  </>
);

const SkillsCombined = () => (
  <>
    <Skills />
    <Projects />
  </>
);

const MainPage = () => {
  return (
    <Router>
      <Design>
        <NavBar />
        <Routes>
          <Route path="/" element={<AboutCombined />} />
          <Route path="/Skills" element={<SkillsCombined />} />
          <Route path="/Cv" element={<Cv />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Privacy" element={<Privacy />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/Education" element={<Navigate to="/" replace />} />
          <Route path="/Projects" element={<Navigate to="/Skills" replace />} />
          <Route path="/Updates" element={<Navigate to="/" replace />} />
        </Routes>
      </Design>
    </Router>
  );
};

export default MainPage;