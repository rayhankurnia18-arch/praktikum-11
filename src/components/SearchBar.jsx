import React, { useState, useEffect } from 'react';

function SearchBar({ onSearch }) {
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(keyword);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword, onSearch]);

  return (
    <div className="card">
      <h2>SearchBar dengan Debounce</h2>

      <input
        type="text"
        placeholder="Ketik kata pencarian..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <p className="info">
        Fungsi search akan dipanggil setelah user berhenti mengetik selama 500ms.
      </p>
    </div>
  );
}

export default SearchBar;