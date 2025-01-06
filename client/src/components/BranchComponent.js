// src/components/BranchComponent.js
import React, { useState } from 'react';

const BranchComponent = ({ index, availableBranches, onChange, onDelete }) => {
  const [branchData, setBranchData] = useState({
    branch_id: '',
    start_time: '10:00:00',
    end_time: '11:00:00',
    days: [],
  });

  // Days of the week (mapped to numbers)
  const daysOfWeek = [
      { name: 'Sunday', value: 0 },
    { name: 'Monday', value: 1 },
    { name: 'Tuesday', value: 2 },
    { name: 'Wednesday', value: 3 },
    { name: 'Thursday', value: 4 },
    { name: 'Friday', value: 5 },
      { name: 'Saturday', value: 6 },
  ];

  // Generate start time options (10:00:00 to 18:00:00 in 30-minute intervals)
  const startTimeOptions = [];
  for (let hour = 10; hour <= 18; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:00`;
      startTimeOptions.push(time);
    }
  }

  // Handle branch name change
  const handleBranchChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...branchData, [name]: value };
    setBranchData(updatedData);
    onChange(index, updatedData); // Notify parent component of changes
  };

  // Handle day checkbox change
  const handleDayChange = (day) => {
    const updatedDays = branchData.days.includes(day)
      ? branchData.days.filter((d) => d !== day) // Remove day if already selected
      : [...branchData.days, day]; // Add day if not selected
    const updatedData = { ...branchData, days: updatedDays };
    setBranchData(updatedData);
    onChange(index, updatedData); // Notify parent component of changes
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
      <div>
        <label>Branch Name:</label>
        <select
          name="branch_id"
          value={branchData.branch_id}
          onChange={handleBranchChange}
          required
        >
          <option value="">Select a branch</option>
          {availableBranches.map((branch) => (
            <option key={branch.id} value={branch.id}>
              {branch.branch_name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Start Time:</label>
        <select
          name="start_time"
          value={branchData.start_time}
          onChange={handleBranchChange}
          required
        >
          {startTimeOptions.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>End Time:</label>
        <select
          name="end_time"
          value={branchData.end_time}
          onChange={handleBranchChange}
          required
        >
          {startTimeOptions.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Days:</label>
        {daysOfWeek.map((day) => (
          <label key={day.value} style={{ display: 'block' }}>
            <input
              type="checkbox"
              checked={branchData.days.includes(day.value)}
              onChange={() => handleDayChange(day.value)}
            />
            {day.name}
          </label>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onDelete(index)}
        style={{ marginTop: '10px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
      >
        Delete Branch
      </button>
    </div>
  );
};

export default BranchComponent;
