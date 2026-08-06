import React from 'react';
import { useNavigate } from 'react-router-dom';

function CodingInstructions() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Coding Instructions</h1>
      <ul>
        <li>Choose a programming language.</li>
        <li>Write your solution in the editor.</li>
        <li>Run your code and verify output.</li>
        <li>Submit once you are satisfied.</li>
      </ul>
      <button onClick={() => navigate('/coding')}>Start Coding</button>
    </div>
  );
}

export default CodingInstructions;
