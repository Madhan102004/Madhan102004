import React from 'react';
import { useNavigate } from 'react-router-dom';

function InterviewProcess() {
  const navigate = useNavigate();
  const company = localStorage.getItem('selectedCompany');

  return (
    <div>
      <h1>Interview Process</h1>
      {company && <p>Selected Company: <strong>{company}</strong></p>}
      <div>
        <button onClick={() => navigate('/aptitude-instructions')}>Aptitude</button>
        <button onClick={() => navigate('/coding-instructions')}>Coding</button>
        <button onClick={() => navigate('/communication')}>Communication</button>
        <button onClick={() => navigate('/hr')}>HR Interview</button>
      </div>
    </div>
  );
}

export default InterviewProcess;
