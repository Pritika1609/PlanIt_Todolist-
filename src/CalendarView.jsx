import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './CalendarDark.css'; // Custom dark mode styles

function CalendarView({ tasks }) {
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Convert date to yyyy-mm-dd format with proper timezone handling
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  
  // Format the selected date for display
  const formatDisplayDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Filter tasks for selected date
  const filteredTasks = tasks.filter(
    (task) => task.dueDate === formatDate(selectedDate)
  );

  return (
    <div className="calendar-view">
      <h2 className="calendar-title">📅 Calendar View</h2>

      <div className="calendar-content">
        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}
          calendarType="gregory" // ✅ Fixed from "US" to valid value
          className="dark-calendar"
        />

        <div className="calendar-tasks">
          <h3>Tasks on {formatDisplayDate(selectedDate)}</h3>
          {filteredTasks.length === 0 ? (
            <p>No tasks on this day.</p>
          ) : (
            <ul>
              {filteredTasks.map((task) => (
                <li key={task.id}>
                  {task.text} {task.completed && '✔️'}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default CalendarView;
