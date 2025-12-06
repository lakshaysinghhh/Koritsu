import { useState, useEffect } from "react";

function FocusPomodoro() {
  const [mode, setMode] = useState("work");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [customTimes, setCustomTimes] = useState({
    work: 25,
    shortBreak: 5,
    longBreak: 15,
  });

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 0) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const startStop = () => setIsRunning(!isRunning);
  const reset = () => {
    setTimeLeft(customTimes[mode] * 60);
    setIsRunning(false);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setTimeLeft(customTimes[newMode] * 60);
    setIsRunning(false);
  };

  const handleCustomTimeChange = (e, type) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      setCustomTimes(prev => ({ ...prev, [type]: value }));
      if (mode === type) setTimeLeft(value * 60);
    }
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4 py-8 gap-8">
      
      <h1 className="text-3xl font-bold text-black text-center mb-4">Focus Pomodoro</h1>

      {/* Pomodoro Timer Card */}
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl border-2 border-black flex flex-col items-center">
        
        <h2 className="text-2xl font-semibold text-black mb-4">
          {mode === "work" ? "Work" : mode === "shortBreak" ? "Short Break" : "Long Break"}
        </h2>

        <div className="text-6xl font-mono text-black mb-6 animate-pulse">
          {formatTime(timeLeft)}
        </div>

        {/* Controls */}
        <div className="flex gap-4 flex-wrap justify-center">
          <button onClick={startStop} className="px-6 py-2 border-2 border-black rounded-full text-black hover:bg-black hover:text-white transition">
            {isRunning ? "Pause" : "Start"}
          </button>
          <button onClick={reset} className="px-6 py-2 border-2 border-black rounded-full text-black hover:bg-black hover:text-white transition">
            Reset
          </button>
        </div>

        {/* Mode Buttons */}
        <div className="flex gap-2 mt-4 flex-wrap justify-center">
          {["work", "shortBreak", "longBreak"].map(m => (
            <button key={m} onClick={() => switchMode(m)}
              className={`px-3 py-1 rounded-md border-2 border-black text-black transition ${
                mode === m ? "bg-green-500 text-white" : "hover:bg-gray-200"
              }`}>
              {m === "work" ? "Work" : m === "shortBreak" ? "Short Break" : "Long Break"}
            </button>
          ))}
        </div>

        {/* Custom Time Inputs */}
        <div className="flex gap-4 mt-4 flex-wrap justify-center">
          {["work", "shortBreak", "longBreak"].map(type => (
            <div key={type} className="flex flex-col items-center">
              <label className="text-black font-semibold">{type === "work" ? "Work" : type === "shortBreak" ? "Short Break" : "Long Break"} (min)</label>
              <input type="number"
                value={customTimes[type]}
                onChange={(e) => handleCustomTimeChange(e, type)}
                className="w-20 border-2 border-black rounded-md text-center text-black font-semibold"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default FocusPomodoro;
