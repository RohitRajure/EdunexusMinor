import React from "react";
import { useNavigate } from "react-router-dom";
import "./ChemistryLab.css";
import { FaArrowLeft, FaFlask, FaAtom, FaVial, FaFireAlt } from "react-icons/fa";

export default function ChemistryLab() {
  const navigate = useNavigate();

  const experiments = [
    {
      title: "Acid-Base Reaction",
      desc: "Mix an acid and a base to form salt and water — classic neutralization.",
      formula: "HCl + NaOH → NaCl + H₂O",
      icon: <FaFlask />,
      color: "#ff7675"
    },
    {
      title: "Combustion Reaction",
      desc: "Burning of hydrocarbons in oxygen to produce CO₂ and water.",
      formula: "CH₄ + 2O₂ → CO₂ + 2H₂O",
      icon: <FaFireAlt />,
      color: "#fdcb6e"
    },
    {
      title: "Decomposition Reaction",
      desc: "Breaking down compounds by heating.",
      formula: "2HgO → 2Hg + O₂",
      icon: <FaVial />,
      color: "#74b9ff"
    },
    {
      title: "Single Displacement",
      desc: "One element replaces another in a compound.",
      formula: "Zn + 2HCl → ZnCl₂ + H₂",
      icon: <FaAtom />,
      color: "#55efc4"
    },
    {
      title: "Double Displacement",
      desc: "Exchange of ions between two compounds.",
      formula: "AgNO₃ + NaCl → AgCl + NaNO₃",
      icon: <FaFlask />,
      color: "#a29bfe"
    }
  ];

  return (
    <div className="chemistry-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>
      <h2 className="chemistry-title">🧪 Chemistry Lab Experiments</h2>
      <p className="chemistry-desc">
        Explore classic chemical reactions, understand the process, and visualize equations!
      </p>

      <div className="chemistry-grid">
        {experiments.map((exp, i) => (
          <div className="chemistry-card" key={i} style={{ "--accent": exp.color }}>
            <div className="chemistry-icon">{exp.icon}</div>
            <h3>{exp.title}</h3>
            <p>{exp.desc}</p>
            <div className="formula">{exp.formula}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
