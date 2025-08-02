import React, { useState } from 'react';
import './App.css';

function StickyWall() {
  const [notes, setNotes] = useState([]);

  const addNewNote = () => {
    const colors = ['#FFF9C4', '#B2EBF2', '#FFCDD2', '#FFE0B2', '#E1BEE7'];
    const newNote = {
      id: Date.now(),
      title: '',
      text: '',
      color: colors[Math.floor(Math.random() * colors.length)],
    };
    setNotes([...notes, newNote]);
  };

  const updateNote = (id, key, value) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, [key]: value } : note
    ));
  };

  return (
    <div className="sticky-wall">
      {notes.map(note => (
        <div
          key={note.id}
          className="sticky-note"
          style={{ backgroundColor: note.color }}
        >
          <input
            className="sticky-title"
            placeholder="Title"
            value={note.title}
            onChange={(e) => updateNote(note.id, 'title', e.target.value)}
          />
          <textarea
            className="sticky-text"
            placeholder="Write your note..."
            value={note.text}
            onChange={(e) => updateNote(note.id, 'text', e.target.value)}
          />
        </div>
      ))}

      <div className="sticky-note add-note" onClick={addNewNote}>
        <span>+</span>
      </div>
    </div>
  );
}

export default StickyWall;
