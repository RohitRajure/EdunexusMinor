// src/pages/mathsolver/MathSolver.jsx
import React, { useState } from "react";
import { FaEquals, FaTrash, FaArrowLeft } from "react-icons/fa";
import "./MathSolver.css";
import { evaluate } from "mathjs";
import { useNavigate } from "react-router-dom";

export default function MathSolver() {
  const navigate = useNavigate();
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSolve = () => {
    try {
      const res = evaluate(expression);
      setResult(res.toString());
      setError("");
    } catch (err) {
      setError("Invalid Expression");
      setResult("");
    }
  };

  const handleClear = () => {
    setExpression("");
    setResult("");
    setError("");
  };

  return (
    <div className="mathsolver-page">
      <div className="mathsolver-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>
        <h1 className="title">🧮 Math Solver</h1>
      </div>

      <div className="mathsolver-container">
        <div className="solver-card">
          <input
            type="text"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            placeholder="Enter any math expression (e.g. sqrt(16) + 3^2)"
            className="expression-input"
          />

          <div className="solver-buttons">
            <button className="solve-btn" onClick={handleSolve}>
              <FaEquals /> Solve
            </button>
            <button className="clear-btn" onClick={handleClear}>
              <FaTrash /> Clear
            </button>
          </div>

          {error && <div className="error-msg">{error}</div>}
          {result && (
            <div className="result-card">
              <h3>Result:</h3>
              <p>{result}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
