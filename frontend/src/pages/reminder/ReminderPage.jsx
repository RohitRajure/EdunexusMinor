import React, { useState } from "react";
import "./ReminderPage.css";

export default function ReminderPage() {
  const [reminders, setReminders] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleAdd = () => {
    if (!title || !date || !time) return alert("Please fill all fields!");
    const newReminder = {
      id: Date.now(),
      title,
      date,
      time,
    };
    setReminders([...reminders, newReminder]);
    setTitle("");
    setDate("");
    setTime("");
  };

  const handleDelete = (id) => {
    setReminders(reminders.filter((r) => r.id !== id));
  };

  return (
    <div className="reminder-container">
      <button className="back-btn" onClick={() => window.history.back()}>
        ⬅ Back
      </button>

      <h1 className="reminder-title">📅 Smart Reminder</h1>

      <div className="reminder-form">
        <input
          type="text"
          placeholder="Enter Reminder Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button className="add-btn" onClick={handleAdd}>
          ➕ Add Reminder
        </button>
      </div>

      <div className="reminder-list">
        {reminders.length === 0 ? (
          <p className="no-reminder">No reminders yet...</p>
        ) : (
          reminders
            .sort((a, b) => new Date(a.date + " " + a.time) - new Date(b.date + " " + b.time))
            .map((reminder) => (
              <div key={reminder.id} className="reminder-card">
                <h3>{reminder.title}</h3>
                <p>
                  📆 {reminder.date} ⏰ {reminder.time}
                </p>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(reminder.id)}
                >
                  🗑 Delete
                </button>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
