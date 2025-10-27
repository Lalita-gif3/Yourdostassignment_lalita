const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 5000;
const TODOS_FILE = path.join(__dirname, 'todos.json');

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Helper functions for file operations
const readTodosFromFile = async () => {
  try {
    const data = await fs.readFile(TODOS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
};

const writeTodosToFile = async (todos) => {
  await fs.writeFile(TODOS_FILE, JSON.stringify(todos, null, 2));
};

// Initialize todos file with empty array if it doesn't exist
const initializeTodosFile = async () => {
  try {
    await fs.access(TODOS_FILE);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeTodosToFile([]);
    }
  }
};

// Input validation middleware
const validateTodo = (req, res, next) => {
  const { title, description, completed } = req.body;
  
  if (req.method === 'POST' || req.method === 'PUT') {
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Title is required and must be a non-empty string'
      });
    }
    
    if (description && typeof description !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Description must be a string'
      });
    }
    
    if (completed !== undefined && typeof completed !== 'boolean') {
      return res.status(400).json({
        success: false,
        error: 'Completed must be a boolean'
      });
    }
  }
  
  next();
};

// ==================== ROUTES ====================

// GET / - Health check endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'To-Do API is running! 🚀',
    timestamp: new Date().toISOString(),
    documentation: `${req.protocol}://${req.get('host')}/docs`,
    endpoints: {
      'GET /': 'Health check',
      'GET /docs': 'API documentation',
      'GET /todos': 'Get all todos',
      'GET /todos/:id': 'Get single todo',
      'POST /todos': 'Create new todo',
      'PUT /todos/:id': 'Update todo',
      'DELETE /todos/:id': 'Delete todo'
    }
  });
});

// GET /docs - API Documentation
app.get('/docs', (req, res) => {
  res.json({
    success: true,
    message: 'To-Do API Documentation',
    version: '1.0.0',
    endpoints: [
      {
        method: 'GET',
        path: '/',
        description: 'Health check and API information'
      },
      {
        method: 'GET',
        path: '/todos',
        description: 'Get all todos',
        query: 'None',
        response: '{ success: boolean, data: array, count: number }'
      },
      {
        method: 'GET',
        path: '/todos/:id',
        description: 'Get single todo by ID',
        response: '{ success: boolean, data: object }'
      },
      {
        method: 'POST',
        path: '/todos',
        description: 'Create new todo',
        body: {
          title: 'string (required)',
          description: 'string (optional)',
          completed: 'boolean (optional, default: false)'
        },
        response: '{ success: boolean, data: object, message: string }'
      },
      {
        method: 'PUT',
        path: '/todos/:id',
        description: 'Update todo by ID',
        body: {
          title: 'string (optional)',
          description: 'string (optional)',
          completed: 'boolean (optional)'
        },
        response: '{ success: boolean, data: object, message: string }'
      },
      {
        method: 'DELETE',
        path: '/todos/:id',
        description: 'Delete todo by ID',
        response: '{ success: boolean, data: object, message: string }'
      }
    ],
    examples: {
      create_todo: {
        method: 'POST',
        url: '/todos',
        body: {
          title: 'Learn Node.js',
          description: 'Study Express framework',
          completed: false
        }
      },
      update_todo: {
        method: 'PUT',
        url: '/todos/123',
        body: {
          title: 'Learn Node.js Updated',
          completed: true
        }
      }
    }
  });
});

// GET /todos - Get all todos
app.get('/todos', async (req, res) => {
  try {
    const todos = await readTodosFromFile();
    
    res.json({
      success: true,
      data: todos,
      count: todos.length
    });
  } catch (error) {
    console.error('Error reading todos:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todos'
    });
  }
});

// GET /todos/:id - Get single todo
app.get('/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todos = await readTodosFromFile();
    const todo = todos.find(t => t.id === id);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }
    
    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('Error fetching todo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todo'
    });
  }
});

// POST /todos - Create a new todo
app.post('/todos', validateTodo, async (req, res) => {
  try {
    const { title, description = '', completed = false } = req.body;
    
    const todos = await readTodosFromFile();
    
    const newTodo = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      completed: Boolean(completed),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    todos.push(newTodo);
    await writeTodosToFile(todos);
    
    res.status(201).json({
      success: true,
      data: newTodo,
      message: 'Todo created successfully'
    });
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create todo'
    });
  }
});

// PUT /todos/:id - Update a todo
app.put('/todos/:id', validateTodo, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    
    const todos = await readTodosFromFile();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }
    
    // Update only provided fields
    if (title !== undefined) {
      todos[todoIndex].title = title.trim();
    }
    
    if (description !== undefined) {
      todos[todoIndex].description = description.trim();
    }
    
    if (completed !== undefined) {
      todos[todoIndex].completed = Boolean(completed);
    }
    
    todos[todoIndex].updatedAt = new Date().toISOString();
    
    await writeTodosToFile(todos);
    
    res.json({
      success: true,
      data: todos[todoIndex],
      message: 'Todo updated successfully'
    });
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update todo'
    });
  }
});

// DELETE /todos/:id - Delete a todo
app.delete('/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const todos = await readTodosFromFile();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }
    
    const deletedTodo = todos.splice(todoIndex, 1)[0];
    await writeTodosToFile(todos);
    
    res.json({
      success: true,
      data: deletedTodo,
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete todo'
    });
  }
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// Initialize and start server
const startServer = async () => {
  try {
    await initializeTodosFile();
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📝 API available at http://localhost:${PORT}`);
      console.log(`✅ Health check: http://localhost:${PORT}/`);
      console.log(`📚 Documentation: http://localhost:${PORT}/docs`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();