"use client";

import { useEffect, useState } from "react";
import { Play, Pause, Square } from "lucide-react";

function pad(number) {
  return String(number).padStart(2, "0");
}

export default function TimeTracker() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [running]);

  function stopTimer() {
    setRunning(false);
    setSeconds(0);
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return (
    <div
      className="flex min-h-56 flex-col justify-between rounded-20 bg-black bg-cover bg-center p-3.75 text-white"
      style={{
        backgroundImage: 'url("/assets/images/webp/mobilebanner.webp")',
      }}
    >
      <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
        Time Tracker
      </h2>

      <p
        className="text-center text-[36px] font-medium leading-100 tabular-nums sm:text-[44px]"
        role="timer"
        aria-live="off"
      >
        {pad(hours)}:{pad(minutes)}:{pad(secs)}
      </p>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((prev) => !prev)}
          aria-label={running ? "Pause timer" : "Start timer"}
          className="focus-ring flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-black"
        >
          {running ? (
            <Pause size={24} className="fill-black" />
          ) : (
            <Play size={24} className="fill-black" />
          )}
        </button>

        <button
          type="button"
          onClick={stopTimer}
          aria-label="Stop and reset timer"
          className="focus-ring flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-status-red text-white"
        >
          <Square size={22} className="fill-white" />
        </button>
      </div>
    </div>
  );
}