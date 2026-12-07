
"use client";

import { useEffect, useRef, useState } from "react";

export default function ProjectProgress() {
  const boxRef = useRef(null);
  const [tip, setTip] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setAnimated(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  function showTip(e, name, value) {
    if (!boxRef.current) return;

    const rect = boxRef.current.getBoundingClientRect();

    setTip({
      name,
      value,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  function hideTip() {
    setTip(null);
  }

  const hot = tip ? tip.name : "";

  const arcStyle = {
    transition:
      "stroke-width 300ms cubic-bezier(0.2, 0.8, 0.2, 1), stroke 300ms ease, filter 300ms ease, stroke-dashoffset 1.3s cubic-bezier(0.65, 0, 0.35, 1)",
  };

  return (
    <div
      ref={boxRef}
      className="relative flex min-w-0 w-full min-h-61 flex-col rounded-20 bg-white p-4 sm:p-4.5"
    >
      <h2 className="text-[18px] font-medium leading-[1.2] sm:text-[19px]">
        Project Progress
      </h2>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs sm:absolute sm:right-4.5 sm:top-14 sm:mt-0 sm:flex-col sm:gap-2 sm:text-sm">
        <p className="flex items-center gap-2 whitespace-nowrap">
          <span className="h-3 w-3 shrink-0 rounded-full bg-brand" />
          Completed
        </p>

        <p className="flex items-center gap-2 whitespace-nowrap">
          <span className="h-3 w-3 shrink-0 rounded-full bg-brand-dark" />
          In Progress
        </p>

        <p className="flex items-center gap-2 whitespace-nowrap">
          <span className="h-3 w-3 shrink-0 rounded-full bg-brand-light" />
          Pending
        </p>
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 items-end">
        <svg
          viewBox="0 0 300 170"
          preserveAspectRatio="xMidYMid meet"
          className="mx-auto mt-3 block h-auto w-full max-w-80 sm:mx-0 sm:mt-auto sm:w-[78%] sm:max-w-full"
        >
          {/* Background Arcs */}
          <path
            d="M 25 150 A 125 125 0 0 1 275 150"
            fill="none"
            stroke="#f3f3f3"
            strokeWidth="28"
            strokeLinecap="round"
          />

          <path
            d="M 60 150 A 90 90 0 0 1 240 150"
            fill="none"
            stroke="#f3f3f3"
            strokeWidth="28"
            strokeLinecap="round"
          />

          <path
            d="M 95 150 A 55 55 0 0 1 205 150"
            fill="none"
            stroke="#f3f3f3"
            strokeWidth="28"
            strokeLinecap="round"
          />

          {/* Completed */}
          <path
            d="M 25 150 A 125 125 0 0 1 153.9 25.1"
            fill="none"
            stroke={hot === "completed" ? "#227d53" : "#1f7a4d"}
            strokeWidth={hot === "completed" ? 32 : 28}
            strokeLinecap="butt"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={animated ? 0 : 1}
            style={{
              ...arcStyle,
              filter:
                hot === "completed"
                  ? "drop-shadow(0px 3px 5px rgba(31,122,77,0.25))"
                  : "none",
            }}
            className="cursor-pointer"
            onPointerMove={(e) => showTip(e, "completed", 51)}
            onPointerLeave={hideTip}
          />

          {/* In Progress */}
          <path
            d="M 60 150 A 90 90 0 0 1 109.1 69.8"
            fill="none"
            stroke={hot === "progress" ? "#1f7a4d" : "#155234"}
            strokeWidth={hot === "progress" ? 32 : 28}
            strokeLinecap="butt"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={animated ? 0 : 1}
            style={{
              ...arcStyle,
              transitionDelay: animated ? "0ms" : "150ms",
              filter:
                hot === "progress"
                  ? "drop-shadow(0px 3px 5px rgba(21,82,52,0.25))"
                  : "none",
            }}
            className="cursor-pointer"
            onPointerMove={(e) => showTip(e, "progress", 35)}
            onPointerLeave={hideTip}
          />

          {/* Pending */}
          <path
            d="M 95 150 A 55 55 0 0 1 100.2 126.6"
            fill="none"
            stroke={hot === "pending" ? "#76d5a3" : "#5dbe8a"}
            strokeWidth={hot === "pending" ? 32 : 28}
            strokeLinecap="butt"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={animated ? 0 : 1}
            style={{
              ...arcStyle,
              transitionDelay: animated ? "0ms" : "300ms",
              filter:
                hot === "pending"
                  ? "drop-shadow(0px 3px 5px rgba(93,190,138,0.3))"
                  : "none",
            }}
            className="cursor-pointer"
            onPointerMove={(e) => showTip(e, "pending", 14)}
            onPointerLeave={hideTip}
          />

          {/* Percentage Labels */}
          <text
            x="185"
            y="35"
            textAnchor="middle"
            fontSize="14"
            fontWeight="500"
            pointerEvents="none"
          >
            51%
          </text>

          <text
            x="140"
            y="68"
            textAnchor="middle"
            fontSize="14"
            fontWeight="500"
            pointerEvents="none"
          >
            35%
          </text>

          <text
            x="130"
            y="108"
            textAnchor="middle"
            fontSize="14"
            fontWeight="500"
            pointerEvents="none"
          >
            14%
          </text>
        </svg>
      </div>

      {/* Tooltip */}
      {tip && (
        <div
          className="pointer-events-none absolute z-10 flex items-center gap-1 whitespace-nowrap rounded-md bg-black/70 px-2 py-1 text-xs text-white"
          style={{
            left: tip.x,
            top: tip.y,
            transform: "translate(-50%, calc(-100% - 12px))",
          }}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-brand-light" />
          {tip.value}%
        </div>
      )}
    </div>
  );
}
