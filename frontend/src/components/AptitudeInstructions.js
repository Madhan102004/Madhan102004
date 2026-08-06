import React from 'react';
import { useNavigate } from 'react-router-dom';

function AptitudeInstructions() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Aptitude Instructions</h1>
      <ul>
        <li>20 Questions</li>
        <li>30 Minutes</li>
        <li>No refresh while test is active</li>
        <li>Previous / Next navigation</li>
      </ul>
      <button onClick={() => navigate('/aptitude')}>Start Test</button>
    </div>
  );
}

export default AptitudeInstructions;
