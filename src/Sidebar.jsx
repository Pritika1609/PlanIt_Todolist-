// import React from 'react';

// function Sidebar({ setActiveList }) {
//   const menuItems = [
//     'Upcoming',
//     'Today',
//     'Calendar',
//     'Sticky Wall',
//     'Task Description'
//   ];

//   const lists = ['Personal', 'Work'];

//   return (
//     <div className="sidebar">
//       <h2>Menu</h2>
//       <input type="text" placeholder="Search" className="search-input" />

//       <div className="section">
//         <h3>Tasks</h3>
//         <ul>
//           {menuItems.map((item) => (
//             <li key={item} onClick={() => setActiveList(item)}>{item}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="section">
//         <h3>Lists</h3>
//         <ul>
//           {lists.map((list) => (
//             <li key={list} onClick={() => setActiveList(list)}>{list}</li>
//           ))}
//         </ul>
//         <button className="add-btn">+ Add New List</button>
//       </div>

//       <div className="section">
//         <h3>Tags</h3>
//         <div className="tags">
//           <span>Tag 1</span>
//           <span>Tag 2</span>
//           <button className="add-btn">+ Add Tag</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Sidebar;
import React, { useState, useEffect } from 'react';
import { FaCalendarAlt, FaClipboardList, FaTasks, FaChevronRight, FaPlus, FaTimes } from 'react-icons/fa';

function Sidebar({ 
  setActiveList, 
  activeList 
}) {
  const [lists, setLists] = useState(['Personal', 'Work']);
  const [newListName, setNewListName] = useState('');
  const [showAddList, setShowAddList] = useState(false);
  const [isListsExpanded, setIsListsExpanded] = useState(true);
  
  // Load lists from localStorage on mount
  useEffect(() => {
    const savedLists = JSON.parse(localStorage.getItem('taskLists'));
    if (savedLists && savedLists.length > 0) {
      setLists(savedLists);
    }
  }, []);
  
  // Save lists to localStorage when they change
  useEffect(() => {
    localStorage.setItem('taskLists', JSON.stringify(lists));
  }, [lists]);
  
  const handleAddList = (e) => {
    e.preventDefault();
    if (newListName.trim() && !lists.includes(newListName.trim())) {
      const updatedLists = [...lists, newListName.trim()];
      setLists(updatedLists);
      setNewListName('');
      setShowAddList(false);
    }
  };

  const menuItems = [
    { name: 'Today', icon: <FaTasks /> },
    { name: 'Upcoming', icon: <FaCalendarAlt /> },
    { name: 'Calendar', icon: <FaCalendarAlt /> },
    { name: 'Sticky Wall', icon: <FaClipboardList /> },
    { name: 'Task Description', icon: <FaClipboardList /> }
  ];



  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>TaskFlow</h2>
      </div>

      <div className="section">
        <ul>
          {menuItems.map((item) => (
            <li 
              key={item.name} 
              className={`menu-item ${activeList === item.name ? 'active' : ''}`}
              onClick={() => setActiveList(item.name)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-text">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="section">
        <div 
          className="section-header"
          onClick={() => setIsListsExpanded(!isListsExpanded)}
        >
          <h3>My Lists</h3>
          <button 
            className={`toggle-btn ${isListsExpanded ? 'expanded' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setIsListsExpanded(!isListsExpanded);
            }}
          >
            <FaChevronRight />
          </button>
        </div>
        
        {isListsExpanded && (
          <>
            {showAddList && (
              <form onSubmit={handleAddList} className="add-list-form">
                <input
                  type="text"
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  placeholder="List name"
                  autoFocus
                  className="list-input"
                />
                <div className="form-actions">
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => setShowAddList(false)}
                  >
                    <FaTimes />
                  </button>
                  <button 
                    type="submit" 
                    className="save-btn"
                    disabled={!newListName.trim()}
                  >
                    <FaPlus />
                  </button>
                </div>
              </form>
            )}
            
            <ul className="lists">
              {lists.map((list) => (
                <li 
                  key={list} 
                  className={`list-item ${activeList === list ? 'active' : ''}`}
                  onClick={() => setActiveList(list)}
                >
                  <span className="list-bullet">•</span>
                  <span className="list-name">{list}</span>
                </li>
              ))}
              <li 
                className="add-list-btn"
                onClick={() => setShowAddList(true)}
              >
                <span className="plus-icon">+</span>
                <span>Add List</span>
              </li>
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
