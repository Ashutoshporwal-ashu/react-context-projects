import React from 'react';
import useProblem from '../context/ProblemContext';

function Header() {
  // Hook se problems ki list nikal li
  const { problems } = useProblem();

  // Filter karke check kiya kitne solve ho gaye
  const solvedCount = problems.filter((prob) => prob.solved).length;

  return (
    <div style={{ background: '#282c34', color: 'white', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>DSA Progress Tracker</h2>
      <p>Total Problems: {problems.length} | Solved: {solvedCount}</p>
    </div>
  );
}

export default Header;