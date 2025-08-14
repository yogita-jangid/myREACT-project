import React, { createContext, useContext, useState } from 'react';

const HealthContext = createContext();

export const useHealth = () => useContext(HealthContext);

export const HealthProvider = ({ children }) => {
  const [entries, setEntries] = useState([]);

  const addEntry = (entry) => {
    setEntries(prev => [...prev, entry]);
  };

  return (
    <HealthContext.Provider value={{ entries, addEntry }}>
      {children}
    </HealthContext.Provider>
  );
};