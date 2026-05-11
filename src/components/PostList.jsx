import React, { useState, useEffect, useCallback } from 'react';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        signal,
      });

      if (!response.ok) {
        throw new Error('Gagal mengambil data');
      }

      const data = await response.json();
      setPosts(data.slice(0, 10));
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const abortController = new AbortController();

    fetchPosts(abortController.signal);

    return () => abortController.abort();
  }, [fetchPosts]);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card">
      <h2>Daftar Post</h2>

      <div className="top-actions">
        <input
          type="text"
          placeholder="Cari berdasarkan title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={() => fetchPosts()}>Refresh</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <ul className="post-list">
          {filteredPosts.length === 0 ? (
            <p>Data tidak ditemukan.</p>
          ) : (
            filteredPosts.map((post) => (
              <li key={post.id}>
                <strong>{post.title}</strong>
                <p>{post.body.substring(0, 100)}...</p>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

export default PostList;