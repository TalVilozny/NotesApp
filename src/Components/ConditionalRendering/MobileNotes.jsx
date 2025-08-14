import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import "../Home/Home.css";

export default function MobileNotes() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    // Load notes from localStorage
    const storedNotes = JSON.parse(localStorage.getItem("Notes")) || [];
    setNotes(storedNotes);
  }, []);

  // Function to handle adding a new note
  const handleAddNote = () => {
    const storedNotes = JSON.parse(localStorage.getItem("Notes")) || [];
    const newId = (storedNotes.length + 1).toString();
    const newTitle = `Note ${newId}`;

    const newNote = { ID: newId, Title: newTitle, Note: "" };

    // Add the new note to localStorage
    const updatedNotes = [...storedNotes, newNote];
    localStorage.setItem("Notes", JSON.stringify(updatedNotes));

    // Update the state
    setNotes(updatedNotes);
  };

  return (
    <div className="notes-app-container">
      <h1 className="mobile-header">My Notes App</h1>
      <div className="mobile-divider"></div>

      <div className="add-note-container">
        <NavLink to={`AddNote/new`}>
          <button className="mobile-add-note-btn" onClick={handleAddNote}>
            + Add Note
          </button>
        </NavLink>
      </div>

      <div className="mobile-notes-list">
        {notes.map((note) => (
          <NavLink
            key={note.ID}
            to={`AddNote/${note.ID}`}
            className="mobile-note-item"
          >
            <div className="mobile-note-title">{note.Title}</div>
            <div className="mobile-note-edit">
              Edit <span className="mobile-arrow">›</span>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
