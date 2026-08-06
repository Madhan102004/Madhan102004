import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CompanySelection from './components/CompanySelection';
import InterviewProcess from './components/InterviewProcess';
import AptitudeInstructions from './components/AptitudeInstructions';
import AptitudeTest from './components/AptitudeTest';
import CodingInstructions from './components/CodingInstructions';
import CodingRound from './components/CodingRound';
import CommunicationRound from './components/CommunicationRound';
import HRInterview from './components/HRInterview';
import Results from './components/Results';
import Profile from './components/Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/companies" element={<CompanySelection />} />
        <Route path="/process" element={<InterviewProcess />} />
        <Route path="/aptitude-instructions" element={<AptitudeInstructions />} />
        <Route path="/aptitude" element={<AptitudeTest />} />
        <Route path="/coding-instructions" element={<CodingInstructions />} />
        <Route path="/coding" element={<CodingRound />} />
        <Route path="/communication" element={<CommunicationRound />} />
        <Route path="/hr" element={<HRInterview />} />
        <Route path="/results" element={<Results />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;
