import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';

import Design from '../details/Design';
import AboutMe from '../details/AboutMe';
import Skills from '../details/Skills';
import Cv from '../details/Cv';
import Contact from '../details/Contact';
import Admin from '../details/Admin';

const MainPage = () => {
  return (
    <Router>
      <Design>
        <Routes>
          <Route path="/" element={<AboutMe />} />
          <Route path="/Skills" element={<Skills />} />
          <Route path="/Cv" element={<Cv />} />
          <Route path="/Contact" element={<Contact />} />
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