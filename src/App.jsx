import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

import Counter from './components/Counter';
import SimpleForm from './components/SimpleForm';
import UserProfile from './components/UserProfile';
import Clock from './components/Clock';
import Timer from './components/Timer';
import PostList from './components/PostList';
import SearchBar from './components/SearchBar';

function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');

    try {
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
      return [];
    }
  });

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    const incompleteCount = todos.filter((todo) => !todo.completed).length;
    document.title = `Todo (${incompleteCount} belum selesai)`;

    return () => {
      document.title = 'React App';
    };
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditValue(todo.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue('');
  };

  const saveEdit = (id) => {
    if (editValue.trim() === '') return;

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editValue } : todo
      )
    );

    setEditingId(null);
    setEditValue('');
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    completed: todos.filter((todo) => todo.completed).length,
    active: todos.filter((todo) => !todo.completed).length,
  };

  return (
    <div className="card">
      <h2>Todo List</h2>

      <div className="add-todo">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Tambahkan tugas baru..."
        />

        <button onClick={addTodo}>Tambah</button>
      </div>

      <div className="filters">
        <button
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'active' : ''}
        >
          Semua ({stats.total})
        </button>

        <button
          onClick={() => setFilter('active')}
          className={filter === 'active' ? 'active' : ''}
        >
          Aktif ({stats.active})
        </button>

        <button
          onClick={() => setFilter('completed')}
          className={filter === 'completed' ? 'active' : ''}
        >
          Selesai ({stats.completed})
        </button>

        <button onClick={clearCompleted} className="danger">
          Hapus Selesai
        </button>
      </div>

      <ul className="todo-list">
        {filteredTodos.map((todo) => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                />

                <button onClick={() => saveEdit(todo.id)}>Simpan</button>
                <button onClick={cancelEdit} className="danger">
                  Batal
                </button>
              </>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />

                <span>{todo.text}</span>

                <button onClick={() => startEdit(todo)}>Edit</button>

                <button onClick={() => deleteTodo(todo.id)} className="danger">
                  Hapus
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="empty-state">Belum ada tugas. Tambahkan tugas baru!</p>
      )}
    </div>
  );
}

function SearchDemo() {
  const [result, setResult] = useState('');

  const handleSearch = useCallback((keyword) => {
    setResult(keyword);
    console.log('Mencari:', keyword);
  }, []);

  return (
    <>
      <SearchBar onSearch={handleSearch} />

      <div className="card">
        <h3>Hasil Keyword:</h3>
        <p>{result || 'Belum ada keyword yang dicari.'}</p>
      </div>
    </>
  );
}

function App() {
  const [page, setPage] = useState('counter');

  const renderPage = () => {
    switch (page) {
      case 'counter':
        return <Counter />;
      case 'form':
        return <SimpleForm />;
      case 'profile':
        return <UserProfile />;
      case 'clock':
        return <Clock />;
      case 'timer':
        return <Timer />;
      case 'posts':
        return <PostList />;
      case 'search':
        return <SearchDemo />;
      case 'todo':
        return <TodoApp />;
      default:
        return <Counter />;
    }
  };

  return (
    <div className="app">
      <h1>Praktikum React Hooks</h1>

      <div className="menu">
        <button onClick={() => setPage('counter')}>Counter</button>
        <button onClick={() => setPage('form')}>Form</button>
        <button onClick={() => setPage('profile')}>User Profile</button>
        <button onClick={() => setPage('clock')}>Clock</button>
        <button onClick={() => setPage('timer')}>Timer</button>
        <button onClick={() => setPage('posts')}>Post List</button>
        <button onClick={() => setPage('search')}>SearchBar</button>
        <button onClick={() => setPage('todo')}>Todo List</button>
      </div>

      {renderPage()}
    </div>
  );
}

export default App;