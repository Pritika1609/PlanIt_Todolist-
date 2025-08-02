import React, { useState } from 'react';

const statusColors = {
  'Not Started': '#ff6b6b',
  'In Progress': '#4dabf7',
  'Completed': '#51cf66',
};

function TaskPanel({ tasks, onAddTask, onSelectTask }) {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('Not Started');

  const handleAdd = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAddTask(input, status);
      setInput('');
      setStatus('Not Started');
    }
  };

  const getStatusBadge = (status) => (
    <span 
      className="status-badge"
      style={{
        backgroundColor: statusColors[status] || '#868e96',
      }}
    >
      {status}
    </span>
  );

  return (
    <div className="task-panel">
      <div className="task-header">
        <h2>My Tasks</h2>
        <form onSubmit={handleAdd} className="task-form">
          <div className="form-group">
            <input
              type="text"
              value={input}
              placeholder="What needs to be done?"
              onChange={(e) => setInput(e.target.value)}
              className="task-input"
              autoFocus
            />
            <div className="form-actions">
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="status-select"
              >
                {Object.keys(statusColors).map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <button type="submit" className="add-button">
                <span className="plus-icon">+</span> Add Task
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="task-list-container">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet. Add one above to get started!</p>
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li 
                key={task.id} 
                onClick={() => onSelectTask(task.id)}
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                <div className="task-content">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={(e) => {
                      e.stopPropagation();
                      onSelectTask(task.id);
                    }}
                    className="task-checkbox"
                  />
                  <span className="task-text">
                    {task.text}
                  </span>
                </div>
                {task.status && getStatusBadge(task.status)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TaskPanel;
