import React from 'react';
import useProblem from '../context/ProblemContext';

function ProblemList() {
  // Hook se array aur toggle function dono nikal liye
  const { problems, toggleStatus } = useProblem();

  return (
    <div>
      {problems.map((prob) => (
        <div key={prob.id} style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            padding: '10px', 
            borderBottom: '1px solid #ccc',
            background: prob.solved ? '#d4edda' : '#f8d7da' // Solved par green, unsolved par red
        }}>
          
          <span style={{ textDecoration: prob.solved ? 'line-through' : 'none' }}>
            {prob.title}
          </span>
          
          <button onClick={() => toggleStatus(prob.id)}>
            {prob.solved ? 'Undo' : 'Mark Solved'}
          </button>
          
        </div>
      ))}
    </div>
  );
}

export default ProblemList;