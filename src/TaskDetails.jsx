import React, { useState, useEffect } from 'react';
import { FaTrash, FaSave, FaCalendarAlt, FaListUl, FaClipboardList } from 'react-icons/fa';

const statusOptions = ['Not Started', 'In Progress', 'Completed'];
const priorityOptions = ['Low', 'Medium', 'High'];

const statusColors = {
  'Not Started': '#ff6b6b',
  'In Progress': '#4dabf7',
  'Completed': '#51cf66',
  'Low': '#51cf66',
  'Medium': '#fcc419',
  'High': '#ff6b6b'
};

function TaskDetails({ task, updateTask, deleteTask }) {
  const [localTask, setLocalTask] = useState({
    id: '',
    text: '',
    description: '',
    status: 'Not Started',
    priority: 'Medium',
    dueDate: new Date().toISOString().split('T')[0],
    list: 'Personal',
    completed: false
  });

  // Load lists from localStorage
  const [lists, setLists] = useState(['Personal', 'Work']);
  
  useEffect(() => {
    const savedLists = JSON.parse(localStorage.getItem('taskLists')) || ['Personal', 'Work'];
    setLists(savedLists);
  }, []);

  useEffect(() => {
    if (task) {
      setLocalTask({
        id: task.id || '',
        text: task.text || '',
        description: task.description || '',
        status: task.status || 'Not Started',
        priority: task.priority || 'Medium',
        dueDate: task.dueDate || new Date().toISOString().split('T')[0],
        list: task.list || 'Personal',
        completed: task.completed || false
      });
    } else {
      // Reset to default when no task is selected
      setLocalTask({
        id: '',
        text: '',
        description: '',
        status: 'Not Started',
        priority: 'Medium',
        dueDate: new Date().toISOString().split('T')[0],
        list: 'Personal',
        completed: false
      });
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalTask(prev => ({
      ...prev,
      [name]: value,
      completed: name === 'status' ? value === 'Completed' : prev.completed
    }));
  };

  const saveChanges = (e) => {
    e.preventDefault();
    if (!localTask.text.trim()) return; // Don't save empty tasks
    
    const updatedTask = {
      ...localTask,
      dueDate: localTask.dueDate || new Date().toISOString().split('T')[0],
      completed: localTask.status === 'Completed',
      updatedAt: new Date().toISOString(),
      ...(!task?.createdAt && { createdAt: new Date().toISOString() })
    };
    updateTask(updatedTask);
  };
  
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(localTask.id);
    }
  };

  if (!task) {
    return (
      <div className="task-details empty">
        <div className="empty-state">
          <div className="empty-icon">
            <FaClipboardList size={48} />
          </div>
          <h3>No Task Selected</h3>
          <p>Select a task to view or edit its details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-details">
      <form onSubmit={saveChanges}>
        <div className="task-details-header">
          <h3>Task Details</h3>
          <div 
            className="status-indicator" 
            style={{ 
              backgroundColor: statusColors[localTask.status] || '#868e96',
              color: '#fff',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '0.8rem',
              fontWeight: '500',
              textTransform: 'capitalize'
            }}
          >
            {localTask.status}
          </div>
        </div>
        
        <div className="form-group">
          <label>Task Name</label>
          <input
            type="text"
            name="text"
            value={localTask.text}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter task name"
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Add a detailed description..."
            value={localTask.description || ''}
            onChange={handleChange}
            className="form-control"
            rows="4"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>List</label>
            <div className="select-wrapper">
              <FaListUl className="select-icon" />
              <select
                name="list"
                value={localTask.list || 'Personal'}
                onChange={handleChange}
                className="form-control"
              >
                {lists.map(list => (
                  <option key={list} value={list}>
                    {list}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select
              name="priority"
              value={localTask.priority || 'Medium'}
              onChange={handleChange}
              className="form-control"
              style={{
                backgroundColor: statusColors[localTask.priority] || '#f8f9fa',
                color: localTask.priority ? '#fff' : '#495057',
                fontWeight: '500'
              }}
            >
              {priorityOptions.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={localTask.status || 'Not Started'}
              onChange={handleChange}
              className="form-control status-select"
              style={{
                backgroundColor: statusColors[localTask.status] || '#f8f9fa',
                color: localTask.status ? '#fff' : '#495057',
                fontWeight: '500'
              }}
            >
              {statusOptions.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <div className="date-input-wrapper">
              <FaCalendarAlt className="date-icon" />
              <input
                type="date"
                name="dueDate"
                value={localTask.dueDate || ''}
                onChange={handleChange}
                className="form-control"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
        </div>

        <div className="task-actions">
          <button 
            type="button"
            className="btn btn-delete" 
            onClick={handleDelete}
          >
            <FaTrash className="icon" /> Delete Task
          </button>
          <button 
            type="submit"
            className="btn btn-save" 
          >
            <FaSave className="icon" /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskDetails;
