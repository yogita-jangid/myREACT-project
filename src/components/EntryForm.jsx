import React, { useState } from 'react';

const EntryForm = ({ addEntry }) => {
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!weight) return;
    const newEntry = {
      weight: parseFloat(weight),
      notes,
      date: new Date().toLocaleDateString(),
    };
    addEntry(newEntry);
    setWeight('');
    setNotes('');
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-3xl shadow-xl max-w-3xl mx-auto mt-12 mb-12">
      <h2 className="text-4xl font-bold text-indigo-800 text-center mb-10 tracking-wide">
        Add New Health Entry
      </h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <label className="block mb-3 text-lg font-medium text-gray-700">
              Weight (kg)
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 60.5"
              className="w-full px-5 py-4 rounded-xl border border-blue-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white text-gray-800 text-lg"
            />
          </div>

          <div>
            <label className="block mb-3 text-lg font-medium text-gray-700">
              Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Felt energetic"
              className="w-full px-5 py-4 rounded-xl border border-blue-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white text-gray-800 text-lg"
            />
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xl rounded-full transition-all duration-200 shadow-md"
          >
            ➕ Add Entry
          </button>
        </div>
      </form>
    </div>
  );
};

export default EntryForm;