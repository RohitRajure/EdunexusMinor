import React, { useEffect, useState } from "react";

const cities = [
  { name: "New York", tz: "America/New_York" },
  { name: "Chicago", tz: "America/Chicago" },
  { name: "Denver", tz: "America/Denver" },
  { name: "Los Angeles", tz: "America/Los_Angeles" },
  { name: "London", tz: "Europe/London" },
  { name: "Tokyo", tz: "Asia/Tokyo" },
  { name: "Sydney", tz: "Australia/Sydney" },
];

export default function TimeNow() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  const mainTime = now.toLocaleTimeString(undefined, {
    hour12: true,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const mainDate = now.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  return (
    <>
      <div className="digital-clock main-clock glow">{mainTime}</div>
      <div className="digital-subtext">{mainDate}</div>

      <div className="world-grid">
        {cities.map((c) => (
          <div key={c.name} className="world-card fade-in-up">
            <div className="world-city">{c.name}</div>
            <div className="world-time">
              {now.toLocaleTimeString("en-US", {
                timeZone: c.tz,
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </div>
            <div className="world-date">
              {now.toLocaleDateString("en-US", {
                timeZone: c.tz,
                weekday: "short",
                month: "short",
                day: "2-digit",
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
