import React from 'react';
import History from '../components/History';

const Reports = ({ entries }) => {
  return (
    <div className="container mx-auto px-4 mt-6">
      <History entries={entries} />
    </div>
  );
};

export default Reports;