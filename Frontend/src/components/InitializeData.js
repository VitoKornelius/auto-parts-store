// src/components/InitializeData.js
import React, { useEffect, useState } from 'react';
import populateData from './populateData'; // Імпортуйте функцію populateData

function InitializeData() {
  const [status, setStatus] = useState('Initializing...');

  useEffect(() => {
    const initialize = async () => {
      try {
        await populateData();
        console.log('Database populated successfully!');
        setStatus('Initialization completed successfully!');
      } catch (error) {
        setStatus('Error initializing data.');
        console.error('Error initializing data:', error);
      }
    };

    initialize();
  }, []);

  return (
    <div className="initialize-data">
      <h2>{status}</h2>
    </div>
  );
}
export default InitializeData;
