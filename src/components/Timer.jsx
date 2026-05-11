import React, { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const saveLap = () => {
    if (seconds > 0) {
      setLaps([...laps, seconds]);
    }
  };

  const resetTimer = () => {
    setSeconds(0);
    setIsRunning(false);
    setLaps([]);
  };

  return (
    <div className="card">
      <h2>Timer: {seconds} detik</h2>

      <div className="button-group">
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={() => setIsRunning(false)}>Stop</button>
        <button onClick={saveLap}>Lap Time</button>
        <button onClick={resetTimer} className="danger">Reset</button>
      </div>

      <div className="result">
        <h3>Daftar Lap Time:</h3>

        {laps.length === 0 ? (
          <p>Belum ada lap time.</p>
        ) : (
          <ul>
            {laps.map((lap, index) => (
              <li key={index}>
                Lap {index + 1}: {lap} detik
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Timer;