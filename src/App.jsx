import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import EntryForm from './components/EntryForm';
import ChartSection from './components/ChartSection';
import Reports from './pages/Reports';
import Home from './pages/Home';

function App() {
  const [entries, setEntries] = useState([]);

  const addEntry = (entry) => {
    setEntries(prev => [...prev, entry]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-800">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <div className="container mx-auto px-4">
              <h1 className="text-3xl font-bold text-center mt-6 mb-4">Welcome to your Health Dashboard</h1>
              <EntryForm addEntry={addEntry} />
              <ChartSection entries={entries} />
              <Dashboard entries={entries} />
            </div>
          } />
          <Route path="/reports" element={<Reports entries={entries} />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
