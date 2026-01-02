import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Dashboard from './pages/Dashboard';
import CandidateForm from './components/candidates/CandidateForm';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-candidate" element={<CandidateForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
