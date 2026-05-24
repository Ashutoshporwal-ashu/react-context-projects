import React, { useState } from 'react';
import useProblem from '../context/ProblemContext'; // Apna hook laya

function AddProblem() {
  const [input, setInput] = useState('');
  
  // Custom hook se sirf addProblem function nikal liya
  const { addProblem } = useProblem();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    
    addProblem(input); // Data global context me bhej diya
    setInput(''); // Input box wapas khali kar diya
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input 
        type="text" 
        placeholder="E.g., Graph BFS or Greedy approach..." 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: '8px', width: '70%' }}
      />
      <button type="submit" style={{ padding: '8px 15px', marginLeft: '10px' }}>Add</button>
    </form>
  );
}

export default AddProblem;