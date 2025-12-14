import React, { useEffect, useState } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [inputMinutes, setInputMinutes] = useState("");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((s) => s - 1);
      }, 1000);
    } else if (seconds === 0 && running) {
      setRunning(false);
      if (seconds === 0) {
        alert("⏰ Timer finished!");
        const audio = new Audio("/alarm.mp3");
        audio.play().catch(() => {});
      }
    }
    return () => clearInterval(interval);
  }, [running, seconds]);

  const format = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleStart = () => {
    if (!seconds && !inputMinutes) return;
    if (!seconds) setSeconds(Number(inputMinutes) * 60);
    setRunning(true);
  };

  const handleReset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <>
      <div className="digital-clock main-clock glow">
        {format(seconds)}
      </div>
      <div className="digital-subtext">Set a countdown timer</div>

      <div className="timer-controls">
        <input
          type="number"
          min="0"
          placeholder="Minutes"
          value={inputMinutes}
          onChange={(e) => setInputMinutes(e.target.value)}
        />
        {!running ? (
          <button className="primary-btn" onClick={handleStart}>
            Start
          </button>
        ) : (
          <button className="primary-btn warning" onClick={() => setRunning(false)}>
            Pause
          </button>
        )}
        <button className="ghost-btn" onClick={handleReset}>
          Reset
        </button>
      </div>
    </>
  );
}
