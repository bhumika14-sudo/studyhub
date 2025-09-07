import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import Resources from './pages/Resources';
import CGPACalculator from './pages/CGPACalculator';
import Scholarships from './pages/Scholarships';
import Internships from './pages/Internships';
import Hackathons from './pages/Hackathons';
import SeniorsGuidance from './pages/SeniorsGuidance';
import Opportunities from './pages/Opportunities';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Dashboard /></Layout>} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/resources" element={<Layout><Resources /></Layout>} />
        <Route path="/cgpacalculator" element={<Layout><CGPACalculator /></Layout>} />
        <Route path="/scholarships" element={<Layout><Scholarships /></Layout>} />
        <Route path="/internships" element={<Layout><Internships /></Layout>} />
        <Route path="/hackathons" element={<Layout><Hackathons /></Layout>} />
        <Route path="/seniorsguidance" element={<Layout><SeniorsGuidance /></Layout>} />
        <Route path="/opportunities" element={<Layout><Opportunities /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;