import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './index.css';
import Home from './components/Home';
import Education from './components/Education';
import Skill from './components/Skill';
import Project from './components/Project';
import Experiance from './components/Experiance';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/Education' element={<Education />} />
      <Route path='/Skill' element={<Skill />} />
      <Route path='/Project' element={<Project />} />
      <Route path='/Experience' element={<Experiance />} />

    </Routes>
  </BrowserRouter>
);


