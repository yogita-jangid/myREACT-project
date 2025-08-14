import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const ChartSection = ({ entries }) => {
  const data = entries.map(entry => ({
    date: entry.date,
    weight: entry.weight
  }));

  return (
    <div className="chart-container mt-6 px-4">
      <h2 className="text-2xl font-bold text-center mb-4">Weight Progress Chart</h2>
      {data.length === 0 ? (
        <p className="text-center">No data to display.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="weight" stroke="#007bff" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default ChartSection;