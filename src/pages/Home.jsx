import React, { useState } from 'react';
import EntryForm from '../components/EntryForm';
import Dashboard from '../components/Dashboard';
import ChartSection from '../components/ChartSection';

const Home = () => {
  const [entries, setEntries] = useState([]);

  const addEntry = (entry) => {
    setEntries(prevEntries => [...prevEntries, entry]);
  };

  return (
    <>
      <EntryForm onAddEntry={addEntry} />
      <Dashboard entries={entries} />
      <ChartSection entries={entries} />
    </>
  );
};

export default Home;