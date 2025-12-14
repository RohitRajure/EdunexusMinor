import React from "react";
import { useNavigate } from "react-router-dom";
import "./TimetablePage.css";

export default function TimetablePage() {
  const navigate = useNavigate();

  const timetable = {
    Monday: [
      { subject: "Mathematics", time: "9:00 AM - 10:00 AM", room: "A-201" },
      { subject: "Computer Networks", time: "10:15 AM - 11:15 AM", room: "Lab-2" },
      { subject: "Break", time: "11:15 AM - 11:45 AM" },
      { subject: "Database Systems", time: "11:45 AM - 12:45 PM", room: "A-105" },
    ],
    Tuesday: [
      { subject: "Operating Systems", time: "9:00 AM - 10:00 AM", room: "A-101" },
      { subject: "Software Engineering", time: "10:15 AM - 11:15 AM", room: "A-301" },
      { subject: "Break", time: "11:15 AM - 11:45 AM" },
      { subject: "Artificial Intelligence", time: "11:45 AM - 12:45 PM", room: "Lab-1" },
    ],
    Wednesday: [
      { subject: "Data Structures", time: "9:00 AM - 10:00 AM", room: "A-201" },
      { subject: "Machine Learning", time: "10:15 AM - 11:15 AM", room: "Lab-2" },
      { subject: "Break", time: "11:15 AM - 11:45 AM" },
      { subject: "Computer Networks", time: "11:45 AM - 12:45 PM", room: "A-202" },
    ],
    Thursday: [
      { subject: "Theory of Computation", time: "9:00 AM - 10:00 AM", room: "A-104" },
      { subject: "Cloud Computing", time: "10:15 AM - 11:15 AM", room: "Lab-3" },
      { subject: "Break", time: "11:15 AM - 11:45 AM" },
      { subject: "Mathematics", time: "11:45 AM - 12:45 PM", room: "A-201" },
    ],
    Friday: [
      { subject: "Software Project", time: "9:00 AM - 11:00 AM", room: "Lab-4" },
      { subject: "Break", time: "11:00 AM - 11:30 AM" },
      { subject: "Seminar / Workshop", time: "11:30 AM - 12:30 PM", room: "Hall-1" },
    ],
  };

  return (
    <div className="time3d-container">
      <div className="time3d-header">
        <h2>🧭 Weekly Timetable</h2>
        <button className="time3d-back" onClick={() => navigate(-1)}>← Back</button>
      </div>

      <div className="time3d-grid">
        {Object.entries(timetable).map(([day, sessions]) => (
          <div key={day} className="time3d-card">
            <div className="time3d-card-inner">
              <div className="time3d-card-front">
                <h3>{day}</h3>
                <p className="hint">Hover to view sessions</p>
              </div>
              <div className="time3d-card-back">
                <h3 className="day-title">{day}</h3>
                {sessions.map((s, i) => (
                  <div
                    key={i}
                    className={`session-item ${s.subject === "Break" ? "break" : ""}`}
                  >
                    <strong>{s.subject}</strong>
                    <p>{s.time}</p>
                    {s.room && <small>📍 {s.room}</small>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
