import React, { useState } from "react";
import "./Writing.css";
import { useNavigate } from "react-router-dom";

export default function Writing() {
  const [text, setText] = useState("");
  const [savedNotes, setSavedNotes] = useState([]);
  const navigate = useNavigate();

  const handleSave = () => {
    if (text.trim() !== "") {
      setSavedNotes([...savedNotes, text]);
      setText("");
    }
  };

  const handleClear = () => {
    setText("");
  };

  const handleDelete = (index) => {
    const updatedNotes = savedNotes.filter((_, i) => i !== index);
    setSavedNotes(updatedNotes);
  };

  return (
    <div className="writing-container">
      <h1 className="writing-title">✍️ Creative Writing Space</h1>
      <p className="writing-subtitle">
        Express your thoughts, ideas, and creativity freely in this 3D universe space.
      </p>

      <div className="writing-editor">
        <textarea
          className="writing-textarea"
          placeholder="Start writing here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        <div className="writing-btn-group">
          <button onClick={handleSave} className="writing-btn save">
            💾 Save
          </button>
          <button onClick={handleClear} className="writing-btn clear">
            🧹 Clear
          </button>
          <button onClick={() => navigate(-1)} className="writing-btn back">
            ← Back
          </button>
        </div>
      </div>

      <h2 className="saved-heading">📚 Saved Notes</h2>
      <div className="notes-grid">
        {savedNotes.length === 0 ? (
          <p className="no-notes">No notes yet. Start writing something amazing!</p>
        ) : (
          savedNotes.map((note, i) => (
            <div key={i} className="note-card">
              <p>{note}</p>
              <button onClick={() => handleDelete(i)} className="delete-btn">
                ❌ Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
