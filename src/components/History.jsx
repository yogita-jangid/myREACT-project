import React from 'react';

const History = ({ entries }) => {
  return (
    <div className="history-container p-4">
      <h2 className="text-2xl font-bold text-center mb-4">Health Entry History</h2>
      {entries.length === 0 ? (
        <p className="text-center">No history available.</p>
      ) : (
        <ul className="space-y-3">
          {entries.map((entry, index) => (
            <li key={index} className="bg-gray-100 p-3 rounded shadow">
              <p><strong>Date:</strong> {entry.date}</p>
              <p><strong>Weight:</strong> {entry.weight} kg</p>
              <p><strong>Notes:</strong> {entry.notes}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default History;