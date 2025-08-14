import React from 'react';

const Dashboard = ({ entries }) => {
  return (
    <div className="dashboard-container">
      <h2 className="text-2xl font-bold text-center mt-4">Your Health Dashboard</h2>
      {entries.length === 0 ? (
        <p className="text-center mt-2">No entries yet.</p>
      ) : (
        <div className="entries-list p-4">
          {entries.map((entry, index) => (
            <div
              key={index}
              className="entry-item bg-white p-3 mb-3 rounded shadow-md"
            >
              <p><strong>Date:</strong> {entry.date}</p>
              <p><strong>Weight:</strong> {entry.weight} kg</p>
              <p><strong>Notes:</strong> {entry.notes}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;