import React, { useState } from 'react';

function SimpleForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [submittedList, setSubmittedList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newData = {
      id: Date.now(),
      name,
      email,
      age,
    };

    setSubmittedList([...submittedList, newData]);

    setName('');
    setEmail('');
    setAge('');
  };

  return (
    <div className="card">
      <h2>Form Input</h2>

      <form onSubmit={handleSubmit} className="form">
        <div>
          <label>Nama</label>
          <input
            type="text"
            value={name}
            placeholder="Masukkan nama"
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            placeholder="Masukkan email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Umur</label>
          <input
            type="number"
            value={age}
            placeholder="Masukkan umur"
            min="1"
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      <div className="result">
        <h3>Data yang Sudah Disubmit:</h3>

        {submittedList.length === 0 ? (
          <p>Belum ada data.</p>
        ) : (
          <ul>
            {submittedList.map((item) => (
              <li key={item.id}>
                <strong>{item.name}</strong> - {item.email} - {item.age} tahun
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default SimpleForm;