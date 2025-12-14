// src/pages/mindmap/MindMap.jsx
import React, { useState } from "react";
import "./MindMap.css";
import { FaPlus, FaTrash, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function MindMap() {
  const navigate = useNavigate();
  const [nodes, setNodes] = useState([]);
  const [lines, setLines] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  // Add a new node
  const addNode = () => {
    const newNode = {
      id: Date.now(),
      text: "New Idea",
      x: Math.random() * 500 + 100,
      y: Math.random() * 300 + 100,
    };
    setNodes([...nodes, newNode]);
  };

  // Handle dragging
  const handleDrag = (e, id) => {
    const newNodes = nodes.map((node) =>
      node.id === id ? { ...node, x: e.clientX - 80, y: e.clientY - 30 } : node
    );
    setNodes(newNodes);
  };

  // Connect nodes
  const handleNodeClick = (id) => {
    if (selectedNode === null) {
      setSelectedNode(id);
    } else if (selectedNode !== id) {
      setLines([...lines, { from: selectedNode, to: id }]);
      setSelectedNode(null);
    }
  };

  // Delete all nodes
  const resetMap = () => {
    if (window.confirm("Clear all ideas?")) {
      setNodes([]);
      setLines([]);
      setSelectedNode(null);
    }
  };

  return (
    <div className="mindmap-page">
      <div className="mindmap-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>
        <h1 className="title">🧠 Mind Map Builder</h1>
        <div className="actions">
          <button className="add-btn" onClick={addNode}>
            <FaPlus /> Add Node
          </button>
          <button className="reset-btn" onClick={resetMap}>
            <FaTrash /> Reset
          </button>
        </div>
      </div>

      <div className="mindmap-container">
        <svg className="lines">
          {lines.map((line, i) => {
            const fromNode = nodes.find((n) => n.id === line.from);
            const toNode = nodes.find((n) => n.id === line.to);
            if (!fromNode || !toNode) return null;
            return (
              <line
                key={i}
                x1={fromNode.x + 80}
                y1={fromNode.y + 30}
                x2={toNode.x + 80}
                y2={toNode.y + 30}
                stroke="#60a5fa"
                strokeWidth="2"
              />
            );
          })}
        </svg>

        {nodes.map((node) => (
          <div
            key={node.id}
            className={`node ${selectedNode === node.id ? "selected" : ""}`}
            style={{ left: node.x, top: node.y }}
            onClick={() => handleNodeClick(node.id)}
            draggable
            onDrag={(e) => handleDrag(e, node.id)}
          >
            <input
              type="text"
              value={node.text}
              onChange={(e) =>
                setNodes(
                  nodes.map((n) =>
                    n.id === node.id ? { ...n, text: e.target.value } : n
                  )
                )
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
