import React, { useState, useEffect } from 'react';

const PRESETS = [
  { text: "Forgot someone's name 1 second after they introduced themselves", type: "status", label: "Status" },
  { text: "Waved back at someone who was waving to the person behind", type: "alert", label: "Alert" },
  { text: "Pulled a push door and stood there in confusion", type: "history", label: "1m ago" },
  { text: "Replied 'You too' to the waiter saying 'Enjoy your meal'", type: "alert", label: "Alert" },
  { text: "Said 'Happy birthday' to someone when it was their own birthday", type: "status", label: "Status" },
  { text: "Tripped on a flat surface and pretended to start jogging", type: "history", label: "5m ago" },
  { text: "Pretended to check phone when walking in the wrong direction", type: "status", label: "Status" },
  { text: "Stared at a text for 2 hours before replying with 'k'", type: "history", label: "12m ago" },
  { text: "Pressed elevator button, then got off on the wrong floor", type: "status", label: "Status" },
  { text: "Held the door for someone who was 50 feet away, forcing them to jog", type: "alert", label: "Alert" }
];

export default function CringeTracker() {
  const [logs, setLogs] = useState([
    { text: "Currently Overthinking a text from 2017", type: "status", label: "Status" },
    { text: "Just made eye contact with a stranger for 0.5s too long", type: "alert", label: "Alert" },
    { text: "Tried to push a pull door. Twice.", type: "history", label: "3m ago" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random preset
      const randomIndex = Math.floor(Math.random() * PRESETS.length);
      const newLog = { ...PRESETS[randomIndex] };
      
      // Update label to reflect it's happening "Just now" or "Live"
      if (newLog.type === 'history') {
        newLog.label = 'Just now';
      }
      
      setLogs(prev => [newLog, ...prev.slice(0, 7)]); // Keep up to 8 logs
    }, 7000); // Add a new log every 7 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="tracker-card glass-card">
      <div className="tracker-title-container">
        <h4 className="tracker-title">Live Tracker</h4>
        <span className="live-pulse">
          <span className="live-pulse-ring"></span>
          <span className="live-pulse-dot"></span>
        </span>
      </div>

      <div className="tracker-list">
        {logs.map((log, index) => {
          let iconName = "history";
          if (log.type === "status") iconName = "radar";
          if (log.type === "alert") iconName = "warning";

          return (
            <div key={index} className={`tracker-item ${log.type}`}>
              <span className={`material-symbols-outlined tracker-icon ${log.type} ${log.type === 'status' ? 'animate-pulse' : ''}`}>
                {iconName}
              </span>
              <div className="tracker-content">
                <p className={`tracker-label ${log.type}`}>{log.label}</p>
                <p className="tracker-text">{log.text}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="tracker-fade-out"></div>
    </div>
  );
}
