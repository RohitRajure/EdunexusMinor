import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CalendarPage.css";

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const navigate = useNavigate();

  const today = new Date();
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Get first and last day of month
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const daysInMonth = lastDay.getDate();
  const startDay = firstDay.getDay();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const days = [];

  // Empty slots before month starts
  for (let i = 0; i < startDay; i++) {
    days.push(<div key={`empty-${i}`} className="empty"></div>);
  }

  // Actual days
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday =
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();

    days.push(
      <div key={d} className={`day-box ${isToday ? "today" : ""}`}>
        {d}
      </div>
    );
  }

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button className="nav-btn" onClick={prevMonth}>&lt;</button>
        <h2>{monthNames[month]} {year}</h2>
        <button className="nav-btn" onClick={nextMonth}>&gt;</button>
      </div>

      {/* Back Button */}
      <div className="calendar-back">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      </div>

      <div className="weekdays">
        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div>
        <div>Thu</div><div>Fri</div><div>Sat</div>
      </div>

      <div className="calendar-grid">{days}</div>
    </div>
  );
}
