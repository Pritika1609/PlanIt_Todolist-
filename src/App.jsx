import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import TaskPanel from './TaskPanel';
import TaskDetails from './TaskDetails';
import CalendarView from './CalendarView';
import StickyWall from './StickyWall';
import TaskDescriptionView from './TaskDescriptionView';
import IntroPage from './IntroPage'; // 👈 Add this import
import './App.css';

function App() {
  const [started, setStarted] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [stickyNotes, setStickyNotes] = useState('');
  const [activeList, setActiveList] = useState('Today');
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('tasks'));
    if (stored) setTasks(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text, status = 'Not Started') => {
    const newTask = {
      id: Date.now(),
      text,
      list: activeList,
      status,
      completed: status === 'Completed',
      description: '',
      dueDate: today,
      tags: [],
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    setSelectedTaskId(null);
  };

  const handleTaskSelect = (id) => {
    setSelectedTaskId(id);
    // Make sure the task details are visible
    const taskElement = document.querySelector('.task-details-container');
    if (taskElement) {
      taskElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeList === 'Today') return task.dueDate === today;
    if (activeList === 'Upcoming') return task.dueDate > today;
    if (['Personal', 'Work'].includes(activeList)) return task.list === activeList;
    return true;
  });

  // Find the selected task, checking both the filtered tasks and all tasks
  const selectedTask = filteredTasks.find(task => task.id === selectedTaskId) || 
                     tasks.find(task => task.id === selectedTaskId) || 
                     null;

  // Show intro page first
  if (!started) {
    return <IntroPage onStart={() => setStarted(true)} />;
  }

  return (
    <div className="app-container">
      <Sidebar activeList={activeList} setActiveList={setActiveList} />
      <main className="main-content">
        <div className={`task-panel-container ${['Today', 'Upcoming'].includes(activeList) ? 'with-details' : ''}`}>
          {activeList === 'Calendar' ? (
            <CalendarView tasks={tasks} />
          ) : activeList === 'Sticky Wall' ? (
            <StickyWall value={stickyNotes} onChange={setStickyNotes} />
          ) : activeList === 'Task Description' ? (
            <TaskDescriptionView task={selectedTask} />
          ) : (
            <TaskPanel
              tasks={filteredTasks}
              onAddTask={addTask}
              onSelectTask={handleTaskSelect}
              activeList={activeList}
            />
          )}
        </div>
        
        {['Today', 'Upcoming'].includes(activeList) && (
          <div className="task-details-container">
            <TaskDetails
              task={selectedTask || null}
              updateTask={updateTask}
              deleteTask={(id) => {
                deleteTask(id);
                setSelectedTaskId(null);
              }}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
