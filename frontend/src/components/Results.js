import React, { useEffect, useState } from 'react';
import api from '../api';

function Results() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await api.get('/result');
        setResult(res.data.result);
      } catch (error) {
        console.error('Fetch failed', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, []);

  if (loading) {
    return <p>Loading results...</p>;
  }

  if (!result) {
    return <p>No results available yet.</p>;
  }

  return (
    <div>
      <h1>Results</h1>
      <p>Aptitude Score: {result.aptitude_score}</p>
      <p>Coding Score: {result.coding_score}</p>
      <p>Communication Score: {result.communication_score}</p>
      <p>HR Score: {result.hr_score}</p>
      <p>Overall Score: {result.overall_score}</p>
    </div>
  );
}

export default Results;
