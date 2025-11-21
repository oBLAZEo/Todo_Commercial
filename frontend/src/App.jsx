
import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css'; // App specific styles including grid and glassmorphism

// Use environment variable for API_URL, fallback to localhost for local dev
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/todos'; 

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Fetch Todos ---
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setTodos(data);
      } catch (err) {
        setError("Failed to fetch todos: " + err.message);
        console.error("Failed to fetch todos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []); // Empty dependency array means this runs once on mount

// --- Add Todo ---
  const addTodo = async (text) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const newTodo = await response.json();
      setTodos([...todos, newTodo]); // Add the new todo from the backend response
    } catch (err) {
       setError("Failed to add todo: " + err.message);
       console.error("Failed to add todo:", err);
    }
  };

  // --- Update Todo ---
  const updateTodo = async (id, updatedFields) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedFields), // { text: 'new text' } or { completed: true }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const updatedTodo = await response.json();
      setTodos(todos.map(todo =>
        todo.id === id ? updatedTodo : todo // Replace the old todo with the updated one
      ));
    } catch (err) {
       setError("Failed to update todo: " + err.message);
       console.error("Failed to update todo:", err);
    }
  };

  // --- Delete Todo ---
  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      // No need to parse JSON for delete success, just filter the state
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
       setError("Failed to delete todo: " + err.message);
       console.error("Failed to delete todo:", err);
    }
  };

  if (loading) {
    return <div className="loading-text">Loading Todos...</div>;
  }

  if (error) {
      return <div className="error-text">Error: {error}</div>;
  }

  return (
    <div className="app-container">
      {/* Bento Grid Layout */}
      <div className="bento-grid-container">

        {/* Grid Item 1: Title / Header */}
        <div className="grid-item grid-item--header">
            <h1>My Bento To-Do App</h1>
            <p>Built with React & Node.js</p>
        </div>

        {/* Grid Item 2: Add New Todo Form */}
        <div className="grid-item grid-item--form">
          <h2>Add New Task</h2>
          <TodoForm onAdd={addTodo} />
        </div>

        {/* Grid Item 3: Todo List */}
        <div className="grid-item grid-item--list">
          <h2>Tasks</h2>
          <TodoList
            todos={todos}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />
           {todos.length === 0 && <p style={{ textAlign: 'center', opacity: 0.8 }}>No tasks yet! Add one above.</p>}
        </div>

         {/* Grid Item 4: Optional - Placeholder/Decorative */}
        <div className="grid-item grid-item--placeholder">
            <p>Placeholder or future feature area</p>
            <div className="glass-circle"></div> {/* Decorative element */}
        </div>

      </div>
    </div>
  );
}

export default App;
