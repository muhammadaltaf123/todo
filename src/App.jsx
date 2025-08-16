import React, { useEffect, useState, useRef } from 'react'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem('react_todo_v1')
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })
  const [text, setText] = useState('')
  const [editingId, setEditingId] = useState(null)
  const inputRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('react_todo_v1', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    inputRef.current?.focus()
  }, [editingId])

  function handleAdd() {
    const trimmed = text.trim()
    if (!trimmed) return
    if (editingId) {
      setTodos(prev => prev.map(t => (t.id === editingId ? { ...t, text: trimmed } : t)))
      setEditingId(null)
      setText('')
    } else {
      const newTodo = {
        id: Date.now(),
        text: trimmed,
        completed: false,
      }
      setTodos(prev => [newTodo, ...prev])
      setText('')
    }
  }

  function handleEdit(id) {
    const t = todos.find(x => x.id === id)
    if (!t) return
    setEditingId(id)
    setText(t.text)
  }

  function handleCancelEdit() {
    setEditingId(null)
    setText('')
    inputRef.current?.focus()
  }

  function handleDelete(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function toggleComplete(id) {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
    if (e.key === 'Escape') handleCancelEdit()
  }

  function clearAll() {
    if (!todos.length) return
    if (window.confirm('Are you sure you want to clear all todos?')) setTodos([])
  }

  return (
    <div className="todo-root">
      <div className="todo-card">
        <h1 className="title">My Todo App</h1>

        <div className="input-row">
          <input
            ref={inputRef}
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={editingId ? 'Update todo...' : 'Add a new todo...'}
            className="todo-input"
          />

          <div className="btn-group">
            <button className="btn primary" onClick={handleAdd}>
              {editingId ? 'Update' : 'Add'}
            </button>
            {editingId ? (
              <button className="btn ghost" onClick={handleCancelEdit}>
                Cancel
              </button>
            ) : (
              <button className="btn ghost" onClick={clearAll}>
                Clear All
              </button>
            )}
          </div>
        </div>

        <div className="stats">
          <span>{todos.length} items</span>
          <span>{todos.filter(t => !t.completed).length} left</span>
        </div>

        <ul className="todo-list">
          {todos.length === 0 && <li className="empty">No todos yet — add one above ✨</li>}

          {todos.map(item => (
            <li key={item.id} className={`todo-item ${item.completed ? 'done' : ''}`}>
              <label className="left">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleComplete(item.id)}
                />
                <span className="text">{item.text}</span>
              </label>

              <div className="actions">
                <button className="icon-btn" onClick={() => handleEdit(item.id)} title="Edit">
                  ✏️
                </button>
                <button className="icon-btn danger" onClick={() => handleDelete(item.id)} title="Delete">
                  🗑️
                </button>
              </div>
            </li>
          ))}
        </ul>

        <footer className="footer">
          <small>Tip: Press Enter to add/update, Esc to cancel edit.</small>
        </footer>
      </div>
    </div>
  )
}