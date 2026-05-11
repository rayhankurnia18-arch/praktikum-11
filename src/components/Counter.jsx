import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const tambah = () => {
    setCount(count + 1);
  };

  const kurang = () => {
    setCount(count > 0 ? count - 1 : 0);
  };

  const tambahLima = () => {
    setCount(count + 5);
  };

  const kurangLima = () => {
    setCount(count - 5 >= 0 ? count - 5 : 0);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="card">
      <h2>Counter: {count}</h2>

      <div className="button-group">
        <button onClick={tambah}>Tambah</button>
        <button onClick={kurang}>Kurang</button>
        <button onClick={tambahLima}>+5</button>
        <button onClick={kurangLima}>-5</button>
        <button onClick={reset} className="danger">Reset</button>
      </div>

      {count === 0 && <p className="info">Nilai counter tidak boleh kurang dari 0.</p>}
    </div>
  );
}

export default Counter;