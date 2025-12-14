import React from "react";
import "./Card.css";

export default function Card({ Icon, title, desc, color, onClick }) {
  return (
    <div className="neo-card" onClick={onClick}>
      <div className="neo-inner">
        <div className="neo-icon" style={{ color }}>
          <Icon size={36} />
        </div>
        <h3 className="neo-title">{title}</h3>
        <p className="neo-desc">{desc}</p>
      </div>
    </div>
  );
}
