import React, { useState } from 'react';
import { ProblemProvider } from './context/ProblemContext';
import Header from './components/Header';
import AddProblem from './components/AddProblem';
import ProblemList from './components/ProblemList';

function App() {
  // State: Default kuch questions daal diye hain
  const [problems, setProblems] = useState([
    { id: 1, title: "Sliding Window Maximum", solved: false },
    { id: 2, title: "Coin Change (DP)", solved: true }
  ]);

  // Function: Naya question add karne ke liye
  const addProblem = (title) => {
    const newProblem = {
      id: Date.now(), // Unique ID banayi
      title: title,
      solved: false
    };
    setProblems([...problems, newProblem]);
  };

  // Function: Solved/Unsolved toggle karne ke liye
  const toggleStatus = (id) => {
    setProblems((prevProblems) => 
      prevProblems.map((prob) => 
        prob.id === id ? { ...prob, solved: !prob.solved } : prob
      )
    );
  };

  return (
    // Provider me state aur dono functions pass kar diye
    <ProblemProvider value={{ problems, addProblem, toggleStatus }}>
      <div style={{ maxWidth: '600px', margin: 'auto', fontFamily: 'sans-serif' }}>
        <Header />
        <AddProblem />
        <ProblemList />
      </div>
    </ProblemProvider>
  );
}

export default App;