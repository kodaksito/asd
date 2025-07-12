import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium'
  });

  // Fetch todos from API
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/todos`);
      setTodos(response.data);
      setError('');
    } catch (err) {
      setError('Error fetching todos. Please make sure the backend is running.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new todo
  const addTodo = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Please enter a title for your todo');
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/todos`, formData);
      setTodos([response.data, ...todos]);
      setFormData({ title: '', description: '', priority: 'medium' });
      setError('');
    } catch (err) {
      setError('Error adding todo. Please try again.');
      console.error('Error adding todo:', err);
    }
  };

  // Toggle todo completion
  const toggleTodo = async (id) => {
    try {
      const response = await axios.patch(`${API_URL}/todos/${id}/toggle`);
      setTodos(todos.map(todo => 
        todo._id === id ? response.data : todo
      ));
    } catch (err) {
      setError('Error updating todo. Please try again.');
      console.error('Error toggling todo:', err);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await axios.delete(`${API_URL}/todos/${id}`);
        setTodos(todos.filter(todo => todo._id !== id));
      } catch (err) {
        setError('Error deleting todo. Please try again.');
        console.error('Error deleting todo:', err);
      }
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Load todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading todos...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="app-title">📝 Todo List</h1>
      
      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <form className="todo-form" onSubmit={addTodo}>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter todo title..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter todo description (optional)..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleInputChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Add Todo
        </button>
      </form>

      <div className="todo-list">
        {todos.length === 0 ? (
          <div className="empty-state">
            <h3>No todos yet!</h3>
            <p>Add your first todo above to get started.</p>
          </div>
        ) : (
          todos.map(todo => (
            <div 
              key={todo._id} 
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
            >
              <div className="todo-header">
                <h3 className={`todo-title ${todo.completed ? 'completed' : ''}`}>
                  {todo.title}
                </h3>
                <span className={`todo-priority priority-${todo.priority}`}>
                  {todo.priority}
                </span>
              </div>

              {todo.description && (
                <p className="todo-description">{todo.description}</p>
              )}

              <div className="todo-meta">
                <span>Created: {formatDate(todo.createdAt)}</span>
                {todo.updatedAt !== todo.createdAt && (
                  <span>Updated: {formatDate(todo.updatedAt)}</span>
                )}
              </div>

              <div className="todo-actions">
                <button
                  onClick={() => toggleTodo(todo._id)}
                  className={`btn btn-sm ${todo.completed ? 'btn-success' : 'btn-primary'}`}
                >
                  {todo.completed ? '✓ Completed' : 'Mark Complete'}
                </button>
                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="btn btn-sm btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;