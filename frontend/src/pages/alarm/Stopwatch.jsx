import React, { useEffect, useState } from "react";

export default function Stopwatch() {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => setMs((t) => t + 10), 10);
    }
    return () => clearInterval(interval);
  }, [running]);

  const format = (time) => {
    const totalSeconds = Math.floor(time / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const hours = Math.floor(minutes / 60);

    const seconds = totalSeconds % 60;
    const msPart = Math.floor((time % 1000) / 10);

    return `${String(hours).padStart(2, "0")}:${String(
      minutes % 60
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(
      msPart
    ).padStart(2, "0")}`;
  };

  const handleReset = () => {
    setRunning(false);
    setMs(0);
  };

  return (
    <>
      <div className="digital-clock main-clock glow">
        {format(ms)}
      </div>
      <div className="digital-subtext">High-precision stopwatch</div>

      <div className="timer-controls">
        {!running ? (
          <button className="primary-btn" onClick={() => setRunning(true)}>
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
