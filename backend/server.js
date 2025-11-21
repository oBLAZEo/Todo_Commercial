
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid'); // For unique IDs

const app = express();
const port = 5000; // Backend runs on port 5000

// --- Middleware ---
app.use(cors()); // Allows frontend on a different port to access the API
app.use(express.json()); // Parses incoming JSON requests

// --- In-memory Data Store ---
let todos = [
  { id: uuidv4(), text: 'Learn React Hooks', completed: false },
  { id: uuidv4(), text: 'Build Node.js API', completed: true },
  { id: uuidv4(), text: 'Style with Glassmorphism', completed: false },
];

// --- API Routes ---

// GET all todos
app.get('/api/todos', (req, res) => {
  // Simulate a slight delay for a more realistic feel (optional)
  // setTimeout(() => {
     res.json(todos);
  // }, 300);
});

// POST create new todo
app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === '') {
    return res.status(400).json({ message: 'Todo text is required' });
  }
  const newTodo = {
    id: uuidv4(),
    text: text.trim(),
    completed: false,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PUT update todo by ID
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { text, completed } = req.body;

  const todoIndex = todos.findIndex(todo => todo.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  // Update only the provided fields (text or completed)
  if (text !== undefined) {
    todos[todoIndex].text = text.trim();
  }
  if (completed !== undefined) {
    todos[todoIndex].completed = completed;
  }

  res.json(todos[todoIndex]); // Respond with the updated todo
});

// DELETE todo by ID
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;

  const initialLength = todos.length;
  todos = todos.filter(todo => todo.id !== id);

  if (todos.length === initialLength) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.status(200).json({ message: 'Todo deleted successfully' });
});

// --- Start Server ---
app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});
