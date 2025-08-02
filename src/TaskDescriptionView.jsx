import React from 'react';
import { FaCalendarAlt, FaListUl, FaFlag } from 'react-icons/fa';

const statusColors = {
  'Not Started': '#ff6b6b',
  'In Progress': '#4dabf7',
  'Completed': '#51cf66',
  'Low': '#51cf66',
  'Medium': '#fcc419',
  'High': '#ff6b6b'
};

function TaskDescriptionView({ task }) {
  // If no task is selected, show a message
  if (!task) {
    return (
      <div className="task-descriptions">
        <div className="empty-state">
          <p>No task selected. Select a task to view its details.</p>
        </div>
      </div>
    );
  }

  // If task has no description, show a different message
  if (!task.description || task.description.trim() === '') {
    return (
      <div className="task-descriptions">
        <h2>Task Details</h2>
        <div className="empty-state">
          <p>No description available for this task.</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="task-descriptions">
      <h2>Task Details</h2>
      <div className="task-description-card">
        <div className="task-description-header">
          <h3>{task.text}</h3>
          <div 
            className="status-badge"
            style={{ backgroundColor: statusColors[task.status] || '#868e96' }}
          >
            {task.status}
          </div>
        </div>
        
        <div className="task-meta">
          <div className="meta-item">
            <FaCalendarAlt className="meta-icon" />
            <span>{formatDate(task.dueDate)}</span>
          </div>
          <div className="meta-item">
            <FaListUl className="meta-icon" />
            <span>{task.list || 'No list'}</span>
          </div>
          <div className="meta-item">
            <FaFlag 
              className="meta-icon" 
              style={{ color: statusColors[task.priority] || '#94a3b8' }} 
            />
            <span>{task.priority || 'No priority'}</span>
          </div>
        </div>
        
        <div className="task-description-content">
          <h4>Description</h4>
          <p>{task.description}</p>
        </div>
        
        {task.createdAt && (
          <div className="task-description-footer">
            <span className="task-date">
              Created: {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskDescriptionView;
