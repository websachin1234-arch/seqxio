
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const dailyData = [
  { label: "MON", name: "Monday", value: 145.3, height: 65 },
  { label: "TUE", name: "Tuesday", value: 158.2, height: 45 },
  { label: "WED", name: "Wednesday", value: 132.7, height: 55 },
  { label: "THU", name: "Thursday", value: 190.4, height: 100 },
  { label: "FRI", name: "Friday", value: 138.9, height: 52 },
  { label: "SAT", name: "Saturday", value: 176.5, height: 85 },
  { label: "SUN", name: "Sunday", value: 174.1, height: 83 },
];

const weeklyData = [
  { label: "Week1", name: "Week 1", value: 610.4, height: 60 },
  { label: "Week 2", name: "Week 2", value: 680.3, height: 72 },
  { label: "Week3", name: "Week 3", value: 720.1, height: 55 },
  { label: "Week 4", name: "Week 4", value: 655.8, height: 85 },
  { label: "Week5", name: "Week 5", value: 790.2, height: 70 },
  { label: "Week 6", name: "Week 6", value: 812.6, height: 95 },
];

export default function StatsCards() {
  const [period, setPeriod] = useState("daily");
  const [unit, setUnit] = useState("lbs");
  const [hovered, setHovered] = useState(null);

  const data = period === "daily" ? dailyData : weeklyData;

  return (
    <div className="mt-0 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:h-47 xl:grid-cols-4">

      {/* Total Projects */}
      <div
        className="card flex min-h-47 flex-col gap-4 bg-gg1 pt-4! pb-6.5 pr-3.25! pl-4! text-white"
        style={{
          background: "linear-gradient(160deg, #1d7a4e 0%, #0f4d33 100%)",
        }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-medium leading-100 sm:text-[20px]">
            Total Projects
          </h2>

          <button className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-brand-dark transition hover:bg-brand-light hover:text-white">
            <ArrowUpRight size={14} />
          </button>
        </div>

        <p className="mt-4 text-[52px] font-semibold leading-100 tracking-tight xl:text-[64px]">
          24
        </p>

        <p className="mt-auto flex items-center gap-2 whitespace-nowrap text-[12px] leading-100 text-neon-green">
          <span className="flex items-center gap-1 rounded-5 border border-neon-green px-1.5 py-0.75 text-[11px]">
            5 ▲
          </span>
          Increased from last month
        </p>
      </div>

      {/* Ended Projects */}
      <div className="card flex min-h-47 flex-col gap-4 bg-white pt-4! pb-6.5 pr-3.25! pl-4!">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-medium leading-100 sm:text-[20px]">
            Ended Projects
          </h2>

          <button className="flex h-6 w-6 items-center justify-center rounded-full border border-ink text-ink transition hover:border-brand hover:bg-brand hover:text-white">
            <ArrowUpRight size={14} />
          </button>
        </div>

        <p className="mt-4 text-[52px] font-semibold leading-100 tracking-tight xl:text-[64px]">
          10
        </p>

        <p className="mt-auto flex items-center gap-2 whitespace-nowrap text-[12px] leading-100 text-mid-green">
          <span className="flex items-center gap-1 rounded-5 border border-mid-green px-1.5 py-0.75 text-[11px]">
            6 ▲
          </span>
          Increased from last month
        </p>
      </div>

      {/* Collected Waste Summary */}
      <div className="card flex min-h-47 flex-col gap-4 bg-white pt-4! pb-6.5 pr-3.25! pl-4! sm:col-span-2 sm:flex-row sm:gap-2">

        {/* Left Section */}
        <div className="flex flex-col justify-between sm:w-[52%] sm:shrink-0">
          <h2 className="whitespace-nowrap text-[17px] font-medium leading-100 sm:text-[20px]">
            Collected Waste Summary
          </h2>

          <p className="mt-4 text-[52px] font-semibold leading-100 tracking-tight xl:text-[64px]">
            1,284.6
          </p>

          <p className="mt-4 flex items-center gap-2 whitespace-nowrap text-[12px] leading-100 text-mid-green">
            <span className="flex items-center gap-1 rounded-5 border border-mid-green px-1.5 py-0.75 text-[11px]">
              200 ▲
            </span>
            Increased from last month
          </p>
        </div>

        {/* Right Section */}
        <div className="flex min-w-0 flex-1 flex-col">

          {/* Controls */}
          <div className="flex items-center gap-2">
            <div className="flex rounded-5 bg-track p-0.5 text-[10px] leading-100">
              <button
                onClick={() => {
                  setPeriod("daily");
                  setHovered(null);
                }}
                aria-pressed={period === "daily"}
                className={`focus-ring rounded-sm px-2 py-0.75 capitalize transition-colors ${
                  period === "daily"
                    ? "bg-white text-ink shadow-sm"
                    : "text-dark-gray"
                }`}
              >
                Daily
              </button>

              <button
                onClick={() => {
                  setPeriod("weekly");
                  setHovered(null);
                }}
                aria-pressed={period === "weekly"}
                className={`focus-ring rounded-sm px-2 py-0.75 capitalize transition-colors ${
                  period === "weekly"
                    ? "bg-white text-ink shadow-sm"
                    : "text-dark-gray"
                }`}
              >
                Weekly
              </button>
            </div>

            <div className="flex rounded-5 bg-track p-0.5 text-[10px] leading-100">
              <button
                onClick={() => setUnit("lbs")}
                aria-pressed={unit === "lbs"}
                className={`focus-ring rounded-sm px-2 py-0.75 transition-colors ${
                  unit === "lbs"
                    ? "bg-white text-ink shadow-sm"
                    : "text-dark-gray"
                }`}
              >
                lbs
              </button>

              <button
                onClick={() => setUnit("tons")}
                aria-pressed={unit === "tons"}
                className={`focus-ring rounded-sm px-2 py-0.75 transition-colors ${
                  unit === "tons"
                    ? "bg-white text-ink shadow-sm"
                    : "text-dark-gray"
                }`}
              >
                tons
              </button>
            </div>

            <button className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink text-ink transition hover:border-brand hover:bg-brand hover:text-white">
              <ArrowUpRight size={14} />
            </button>
          </div>

          {/* Chart */}
          <div className="relative mt-2 flex min-h-26.25 flex-1 flex-col pt-2">

            {/* 5 Horizontal Dashed Grid Lines */}
            <div className="pointer-events-none absolute inset-x-0 top-2 bottom-0 z-0 flex flex-col justify-between">
              {[1, 2, 3, 4, 5].map((line) => (
                <div
                  key={line}
                  className="w-full border-t border-dashed border-[#e3e7e5]"
                />
              ))}
            </div>

            {/* Bottom Baseline */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 border-t-2 border-[#e5e7e9]" />

            {/* Bars */}
            <div className="relative z-10 flex min-h-0 flex-1 items-end justify-between gap-1.5 sm:gap-2">
              {data.map((item, index) => (
                <div
                  key={item.name}
                  className="relative flex h-full flex-1 flex-col items-center justify-end rounded-5"
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setHovered(index)}
                >

                  {/* Tooltip */}
                  {hovered === index && (
                    <div className="absolute left-1/2 top-0 z-20 w-max -translate-x-1/2 rounded-5 bg-white px-2 py-1.5 text-center text-[10px] leading-120 shadow-[0_3px_12px_rgba(0,0,0,0.12)]">
                      <span className="font-medium">
                        {item.name}
                      </span>
                      <br />
                      <span className="text-bright-green">
                        {item.value} {unit}
                      </span>
                    </div>
                  )}

                  {/* Hover Background */}
                  <div
                    className={`flex h-full w-full items-end justify-center rounded-5 transition-colors duration-300 ${
                      hovered === index ? "bg-track/60" : ""
                    }`}
                  >
                    {/* Bar */}
                    <div
                      className="w-2.5 rounded-t-sm bg-mid-green transition-all duration-500 ease-out hover:brightness-110 sm:w-3"
                      style={{
                        height: `${item.height}%`,
                        transform:
                          hovered === index
                            ? "scaleX(1.12)"
                            : "scaleX(1)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart Labels */}
          <div className="relative z-10 mt-1.5 flex justify-between gap-1.5 text-[9px] leading-100 text-body-text sm:gap-2">
            {data.map((item) => (
              <span
                key={item.name}
                className="flex-1 text-center uppercase"
              >
                {item.label}
              </span>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
