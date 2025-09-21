import React, { useEffect, useState } from "react";

const PRESET_EVENT_NAME = "Conference Day"; 
// Use a full ISO string with timezone to avoid surprises.
// Example below is 9:00 AM on Nov 20, 2025 in Kuala Lumpur (UTC+08:00).
const PRESET_EVENT_DATE_ISO = "2025-11-04T00:00:00+08:00";

const CountDown = () => {
  const [eventName] = useState(PRESET_EVENT_NAME);
  const [eventDate] = useState(PRESET_EVENT_DATE_ISO);
  const [countdownStarted, setCountdownStarted] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(() => {
    const now = Date.now();
    const target = new Date(PRESET_EVENT_DATE_ISO).getTime();
    return Math.max(target - now, 0);
  });

  useEffect(() => {
    if (!countdownStarted) return;

    const tick = () => {
      const now = Date.now();
      const target = new Date(eventDate).getTime();
      const remaining = target - now;
      setTimeRemaining(remaining <= 0 ? 0 : remaining);
      // if (remaining <= 0) {
      //   // Optional: play a sound or trigger any completion UI here
      //   alert("Countdown complete!");
      // }
    };

    // Immediate update so UI doesn’t wait a second on mount
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [countdownStarted, eventDate]);

  useEffect(() => {
    if (countdownStarted) {
      document.title = eventName;
    }
  }, [countdownStarted, eventName]);

  const handleStop = () => setCountdownStarted(false);
  const handleResume = () => setCountdownStarted(true);
  const handleReset = () => {
    setCountdownStarted(false);
    const target = new Date(PRESET_EVENT_DATE_ISO).getTime();
    setTimeRemaining(Math.max(target - Date.now(), 0));
  };

  const formatDate = (date) => {
    const options = { month: "long", day: "numeric", year: "numeric" };
    return new Date(date).toLocaleDateString("en-US", options);
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.max(Math.floor(ms / 1000), 0);
    const days = Math.floor(totalSeconds / (24 * 3600));
    const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (n) => n.toString().padStart(2, "0");

    return (
      <div className="countdown-display">
        <div className="countdown-value">
          {pad(days)} <span>days</span>
        </div>
        <div className="countdown-value">
          {pad(hours)} <span>hours</span>
        </div>
        <div className="countdown-value">
          {pad(minutes)} <span>minutes</span>
        </div>
        <div className="countdown-value">
          {pad(seconds)} <span>seconds</span>
        </div>
      </div>
    );
  };

  return (
    <div className="countdown-timer-container">
      <h2 className="countdown-name">{eventName}</h2>
      <p className="countdown-date">{formatDate(eventDate)}</p>

      {formatTime(timeRemaining)}

      {/* <div className="control-buttons">
        {countdownStarted ? (
          <button onClick={handleStop}>Pause</button>
        ) : (
          <button onClick={handleResume}>Resume</button>
        )}
        <button onClick={handleReset}>Reset</button>
      </div> */}
    </div>
  );
};

export default CountDown;
export { CountDown };  
