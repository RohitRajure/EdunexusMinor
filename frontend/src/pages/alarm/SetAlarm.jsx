import React, { useEffect, useState } from "react";
import axios from "axios";

const QUICK_TIMES = [
  "04:00",
  "04:30",
  "05:00",
  "05:30",
  "06:00",
  "06:30",
  "07:00",
  "07:30",
  "08:00",
  "08:30",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
];

export default function SetAlarm({ onClose, onAlarmCreated }) {
  const [time, setTime] = useState("");
  const [label, setLabel] = useState("");
  const [alarms, setAlarms] = useState([]);

  useEffect(() => {
    loadAlarms();
  }, []);

  const loadAlarms = async () => {
    try {
      const res = await axios.get("http://localhost:5000/alarms");
      setAlarms(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const saveAlarm = async (timeValue) => {
    if (!timeValue && !time) return alert("Select a time");
    const selectedTime = timeValue || time; // "HH:MM"

    try {
      const res = await axios.post("http://localhost:5000/alarms", {
        time: selectedTime,
        label,
      });
      onAlarmCreated && onAlarmCreated(res.data.alarm);
      setLabel("");
      setTime("");
      loadAlarms();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="alarm-modal-backdrop" onClick={onClose}>
      <div
        className="alarm-modal slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Set the alarm</h2>
          <button className="icon-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Custom time */}
        <div className="modal-row">
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="time-input"
          />
          <input
            type="text"
            placeholder="Label (optional)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="label-input"
          />
          <button className="primary-btn" onClick={() => saveAlarm()}>
            Save
          </button>
        </div>

        {/* Quick slots */}
        <div className="modal-grid">
          {QUICK_TIMES.map((t) => (
            <button
              key={t}
              className="quick-time-btn"
              onClick={() => saveAlarm(t)}
            >
              {toDisplay(t)}
            </button>
          ))}
        </div>

        {/* Recently used list */}
        <div className="modal-recent">
          <h3>Recently used</h3>
          {alarms.length === 0 && (
            <p className="muted">No alarms saved yet.</p>
          )}
          <ul>
            {alarms.slice(0, 10).map((a) => (
              <li key={a._id}>
                <span className="alarm-time">{toDisplay(a.time)}</span>
                <span className="alarm-label">{a.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function toDisplay(hhmm) {
  if (!hhmm) return "";
  let [h, m] = hhmm.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  if (h === 0) h = 12;
  else if (h > 12) h -= 12;
  return `${h}:${String(m).padStart(2, "0")} ${ampm}`;
}
