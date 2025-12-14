import React, { useState } from "react";
import "./Ideas.css";
import { useNavigate } from "react-router-dom";
import { FaLightbulb, FaSave, FaTrash, FaArrowLeft } from "react-icons/fa";

export default function Ideas() {
  const [idea, setIdea] = useState("");
  const [ideas, setIdeas] = useState([]);
  const navigate = useNavigate();

  const handleAdd = () => {
    if (idea.trim() !== "") {
      setIdeas([...ideas, idea]);
      setIdea("");
    }
  };

  const handleDelete = (index) => {
    setIdeas(ideas.filter((_, i) => i !== index));
  };

  return (
    <div className="ideas-container">
      {/* Title Section */}
      <div className="ideas-header">
        <FaLightbulb className="ideas-icon" />
        <h1 className="ideas-title">💡 Creative Idea Generator</h1>
        <p className="ideas-subtitle">
          Think. Imagine. Innovate. Share your brightest ideas in this universe of creativity.
        </p>
      </div>

      {/* Input Section */}
      <div className="ideas-input-box">
        <textarea
          placeholder="Type your idea here..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          className="ideas-textarea"
        ></textarea>
        <div className="ideas-btn-group">
          <button className="ideas-btn add" onClick={handleAdd}>
            <FaSave /> Save Idea
          </button>
          <button className="ideas-btn back" onClick={() => navigate(-1)}>
            <FaArrowLeft /> Back
          </button>
        </div>
      </div>

      {/* Saved Ideas Section */}
      <h2 className="ideas-list-title">✨ Your Saved Ideas</h2>
      <div className="ideas-grid">
        {ideas.length === 0 ? (
          <p className="no-ideas">No ideas yet... Start brainstorming!</p>
        ) : (
          ideas.map((text, i) => (
            <div key={i} className="idea-card">
              <h3>💭 Idea #{i + 1}</h3>
              <p>{text}</p>
              <button className="delete-btn" onClick={() => handleDelete(i)}>
                <FaTrash /> Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
