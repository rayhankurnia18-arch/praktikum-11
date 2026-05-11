import React, { useState } from 'react';

function UserProfile() {
  const [user, setUser] = useState({
    username: '',
    age: 0,
    isActive: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setUser((prevUser) => ({
      ...prevUser,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  return (
    <div className="card">
      <h2>User Profile</h2>

      <div className="form">
        <div>
          <label>Username</label>
          <input
            name="username"
            placeholder="Username"
            value={user.username}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Umur</label>
          <input
            name="age"
            type="number"
            placeholder="Umur"
            value={user.age}
            onChange={handleChange}
          />
        </div>

        <label className="checkbox-label">
          <input
            name="isActive"
            type="checkbox"
            checked={user.isActive}
            onChange={handleChange}
          />
          Aktif
        </label>
      </div>

      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}

export default UserProfile;