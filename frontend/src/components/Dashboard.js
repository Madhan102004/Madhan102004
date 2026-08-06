import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const company = localStorage.getItem('selectedCompany');

  const handleLogout = () => {
    localStorage.removeItem('selectedCompany');
    localStorage.removeItem('userToken');
    navigate('/');
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to the AI Placement Interview Portal.</p>
      {company && <p>Selected company: <strong>{company}</strong></p>}
      <button onClick={() => navigate('/companies')}>Company Selection</button>
      <button onClick={() => navigate('/process')}>Interview Process</button>
      <button onClick={() => navigate('/results')}>View Results</button>
      <button onClick={() => navigate('/profile')}>Profile</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
