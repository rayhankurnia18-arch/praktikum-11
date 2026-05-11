import React, { useState, useEffect } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    console.log('Clock mounted - useEffect dijalankan sekali');

    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      console.log('Clock unmounted - cleanup dijalankan');
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="card">
      <h2>Waktu Saat Ini</h2>
      <p className="time">{time.toLocaleTimeString()}</p>
    </div>
  );
}

export default Clock;