import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function CodingRound() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('print("Hello, world!")');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleRun = () => {
    setOutput('Running code...');
    setTimeout(() => {
      setOutput('Output not available in preview mode. Submit to save your answer.');
    }, 700);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setMessage('');
    try {
      await api.post('/coding/submit-code', {
        language,
        code,
        input,
      });
      setMessage('Code submitted successfully.');
      navigate('/communication');
    } catch (error) {
      console.error('Submit failed', error);
      setMessage('Unable to submit code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Coding Round</h1>
      <div>
        <label>
          Language:
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="c">C</option>
            <option value="cpp">C++</option>
          </select>
        </label>
      </div>
      <div>
        <textarea
          style={{ width: '100%', height: '220px' }}
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>
      <div>
        <h3>Sample Input</h3>
        <textarea
          style={{ width: '100%', height: '80px' }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter input for your code"
        />
      </div>
      <div>
        <button onClick={handleRun}>Run</button>
        <button onClick={handleSubmit} disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
      </div>
      <div>
        <h3>Output Console</h3>
        <pre>{output}</pre>
      </div>
      {message && <p>{message}</p>}
    </div>
  );
}

export default CodingRound;
