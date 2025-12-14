import React, { useEffect, useState } from "react";
import "./Alarm.css";
import axios from "axios";
import SetAlarm from "./SetAlarm";
import Timer from "./Timer";
import Stopwatch from "./Stopwatch";
import TimeNow from "./TimeNow";

const TABS = {
  ALARM: "alarm",
  TIMER: "timer",
  STOPWATCH: "stopwatch",
  TIME: "time",
};

const formatDisplayTime = (date) => {
  let h = date.getHours();
  const m = date.getMinutes();
  const s = date.getSeconds();
  const session = h >= 12 ? "pm" : "am";

  if (h === 0) h = 12;
  else if (h > 12) h -= 12;

  return `${String(h).padStart(2, "0")}:${String(m).padStart(
    2,
    "0"
  )}:${String(s).padStart(2, "0")} ${session}`;
};

const getAlarmKey = (date) =>
  `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes()
  ).padStart(2, "0")}`;

export default function AlarmHome() {
  const [activeTab, setActiveTab] = useState(TABS.ALARM);
  const [displayTime, setDisplayTime] = useState(formatDisplayTime(new Date()));
  const [displayDate, setDisplayDate] = useState("");
  const [showSetAlarm, setShowSetAlarm] = useState(false);
  const [alarms, setAlarms] = useState([]);

  // theme state
  const [mode, setMode] = useState("dark"); // "dark" | "light"
  const [palette, setPalette] = useState("neon"); // "blue" | "orange" | "neon" | "cyberpunk"
  const [autoNight, setAutoNight] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  // ---------------------- THEME EFFECTS ----------------------

  // apply theme to <html> attributes
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);
    root.setAttribute("data-palette", palette);
  }, [mode, palette]);

  // load theme from backend on first mount
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const res = await axios.get("http://localhost:5000/theme");
        const t = res.data;
        if (t.mode) setMode(t.mode);
        if (t.palette) setPalette(t.palette);
        if (typeof t.autoNight === "boolean") setAutoNight(t.autoNight);
      } catch (err) {
        console.error("Failed to load theme", err);
      }
    };
    loadTheme();
  }, []);

  // save theme to backend whenever it changes
  useEffect(() => {
    const saveTheme = async () => {
      try {
        await axios.post("http://localhost:5000/theme", {
          mode,
          palette,
          autoNight,
        });
      } catch (err) {
        console.error("Failed to save theme", err);
      }
    };
    saveTheme();
  }, [mode, palette, autoNight]);

  // auto night mode checker
  useEffect(() => {
    if (!autoNight) return;

    const applyAutoMode = () => {
      const hour = new Date().getHours();
      if (hour >= 19 || hour < 6) {
        setMode("dark");
      } else {
        setMode("light");
      }
    };

    applyAutoMode(); // initial
    const interval = setInterval(applyAutoMode, 60 * 1000); // every minute
    return () => clearInterval(interval);
  }, [autoNight]);

  // ---------------------- CLOCK + ALARMS ----------------------

  useEffect(() => {
    fetchAlarms();
  }, []);

  const fetchAlarms = async () => {
    try {
      const res = await axios.get("http://localhost:5000/alarms");
      setAlarms(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setDisplayTime(formatDisplayTime(now));
      setDisplayDate(
        now.toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "2-digit",
          year: "numeric",
        })
      );
      checkAlarms(now);
    }, 1000);

    return () => clearInterval(interval);
  }, [alarms]);

  const checkAlarms = (now) => {
    const key = getAlarmKey(now);
    alarms.forEach((a) => {
      if (a.active && a.time === key) {
        alert(`⏰ Alarm: ${a.label || a.time}`);
        const audio = new Audio("/alarm.mp3");
        audio.play().catch(() => {});
      }
    });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case TABS.ALARM:
        return (
          <div className="panel fade-in-up">
            <div className="digital-clock main-clock glow">{displayTime}</div>
            <div className="digital-subtext">{displayDate}</div>

            <button
              className="primary-btn mt-lg"
              onClick={() => setShowSetAlarm(true)}
            >
              Set Alarm
            </button>
          </div>
        );
      case TABS.TIMER:
        return (
          <div className="panel fade-in-up">
            <Timer />
          </div>
        );
      case TABS.STOPWATCH:
        return (
          <div className="panel fade-in-up">
            <Stopwatch />
          </div>
        );
      case TABS.TIME:
        return (
          <div className="panel fade-in-up">
            <TimeNow />
          </div>
        );
      default:
        return null;
    }
  };

  const toggleMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
    // if user toggles manually, turn off autoNight (optional)
    setAutoNight(false);
  };

  return (
    <div className="alarm-app">
      {/* Sidebar */}
      <aside className="alarm-sidebar slide-in-left">
        <div>
          <div className="logo-main">EduClock</div>

          <div className="sidebar-nav">
            <SidebarItem
              label="Alarm Clock"
              icon="⏰"
              active={activeTab === TABS.ALARM}
              onClick={() => setActiveTab(TABS.ALARM)}
            />
            <SidebarItem
              label="Timer"
              icon="⏲️"
              active={activeTab === TABS.TIMER}
              onClick={() => setActiveTab(TABS.TIMER)}
            />
            <SidebarItem
              label="Stopwatch"
              icon="⏱️"
              active={activeTab === TABS.STOPWATCH}
              onClick={() => setActiveTab(TABS.STOPWATCH)}
            />
            <SidebarItem
              label="Time"
              icon="🕒"
              active={activeTab === TABS.TIME}
              onClick={() => setActiveTab(TABS.TIME)}
            />
          </div>
        </div>

        <div className="sidebar-footer">
          <button className="ghost-btn">Tools ▾</button>
        </div>
      </aside>

      {/* Main content */}
      <main className="alarm-main">
        <header className="alarm-header">
          <h1 className="header-title">
            {activeTab === "alarm" && "Alarm Clock"}
            {activeTab === "timer" && "Timer"}
            {activeTab === "stopwatch" && "Stopwatch"}
            {activeTab === "time" && "World Time"}
          </h1>

          <div className="header-right">
            {/* iPhone style theme toggle */}
            <ToggleSwitch
              checked={mode === "dark"}
              onChange={toggleMode}
              labelLeft="☀"
              labelRight="🌙"
            />

            <button
              className="icon-btn"
              title="Settings"
              onClick={() => setShowSettings((s) => !s)}
            >
              ⚙
            </button>
          </div>
        </header>

        <section className="alarm-content">{renderTabContent()}</section>
      </main>

      {/* Settings drawer */}
      {showSettings && (
        <div
          className="settings-panel"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="settings-card slide-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Settings</h2>

            {/* Mode */}
            <div className="settings-row">
              <span>Dark Mode</span>
              <ToggleSwitch
                checked={mode === "dark"}
                onChange={toggleMode}
              />
            </div>

            {/* Auto night */}
            <div className="settings-row">
              <span>Auto Night (7 PM)</span>
              <ToggleSwitch
                checked={autoNight}
                onChange={() => setAutoNight((v) => !v)}
              />
            </div>

            {/* Palette */}
            <div className="settings-row settings-row-column">
              <span>Color Theme</span>
              <div className="palette-row">
                {["blue", "orange", "neon", "cyberpunk"].map((p) => (
                  <button
                    key={p}
                    className={`palette-chip ${
                      palette === p ? "active" : ""
                    } palette-" + p`}
                    data-palette-name={p}
                    onClick={() => setPalette(p)}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {showSetAlarm && (
        <SetAlarm onClose={() => setShowSetAlarm(false)} />
      )}
    </div>
  );
}

/* Sidebar item */
function SidebarItem({ icon, label, active, onClick }) {
  return (
    <button
      className={`sidebar-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <span className="sidebar-icon">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

/* iOS-style Toggle Switch */
function ToggleSwitch({ checked, onChange, labelLeft, labelRight }) {
  return (
    <label className="ios-switch">
      {labelLeft && <span className="switch-label left">{labelLeft}</span>}
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="slider" />
      {labelRight && <span className="switch-label right">{labelRight}</span>}
    </label>
  );
}
