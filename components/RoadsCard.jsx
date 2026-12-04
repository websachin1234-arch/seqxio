"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const PlusIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 3V13M3 8H13"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const CloseSquareIcon = ({ className = "h-6 w-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect width="24" height="24" rx="4" fill="#FF2D3A" />
    <path
      d="M7 7L17 17M17 7L7 17"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const initialRoads = [
  { name: "N Tryon St", status: "bg-status-red" },
  { name: "S Tryon St", status: "bg-status-red" },
  { name: "Independence Blvd", status: "bg-status-amber" },
  { name: "Wilkinson Blvd", status: "bg-status-green" },
  { name: "Freedom Dr", status: "bg-status-red" },
  { name: "South Blvd", status: "bg-status-green" },
  { name: "Central Ave", status: "bg-status-red" },
  { name: "Eastway Dr", status: "bg-status-amber" },
];

const swatches = [
  "#227d53",
  "#155234",
  "#5dbe8a",
  "#d9a5a8",
  "#ff6b6b",
  "#4ecdc4",
  "#45b7d1",
  "#ffa07a",
  "#98d8c8",
  "#f7dc6f",
  "#bb8fce",
  "#85c1e2",
];

function AddRoadModal({ onClose, onAdd }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(swatches[3]);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();

    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const canSubmit = name.trim().length > 0;

  const submit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onAdd({ name: name.trim(), color });
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-road-title"
        className="max-h-[92vh] w-full max-w-125 overflow-y-auto rounded-20 bg-white p-5 sm:p-6"
      >
        <div className="flex items-center justify-between">
          <h2
            id="add-road-title"
            className="text-[22px] font-semibold leading-100 sm:text-[24px]"
          >
            Add New Road
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="focus-ring cursor-pointer rounded-5 transition-transform hover:scale-105"
          >
            <CloseSquareIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="road-name" className="text-[14px] font-medium">
              Road Name
            </label>

            <input
              id="road-name"
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter road name"
              className="focus-ring h-13 w-full rounded-10 border border-ink px-4 text-[17px] placeholder:text-ink/70"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[14px] font-medium">Color</span>

            <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
              {swatches.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Select color ${c}`}
                  aria-pressed={color === c}
                  onClick={() => setColor(c)}
                  style={{ backgroundColor: c }}
                  className={`focus-ring h-9 rounded-lg border-2 transition-transform hover:scale-105 sm:h-10 ${
                    color === c ? "border-ink" : "border-transparent"
                  }`}
                />
              ))}
            </div>

            <label className="mt-2 flex w-fit cursor-pointer items-center gap-3">
              <span
                style={{ backgroundColor: color }}
                className="relative h-10 w-12 overflow-hidden rounded-lg border-2 border-ink"
              >
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </span>

              <span className="text-[14px] text-light-black">
                Or pick a custom color
              </span>
            </label>
          </div>

          <div className="mt-1 flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="focus-ring flex h-12.5 flex-1 cursor-pointer items-center justify-center rounded-full border border-dark-green p-3 text-[16px] font-semibold text-dark-green transition-colors duration-300 hover:bg-dark-green hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!canSubmit}
              className="focus-ring flex h-12.5 flex-1 cursor-pointer items-center justify-center rounded-full bg-gg1 p-3 text-[16px] font-semibold text-white transition-opacity duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add Road
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}

export default function RoadsCard() {
  const [roads, setRoads] = useState(initialRoads);
  const [open, setOpen] = useState(false);
  const listRef = useRef(null);

  const handleAdd = ({ name, color }) => {
    setRoads((prev) => [...prev, { name, color }]);
    setOpen(false);

    requestAnimationFrame(() => {
      const el = listRef.current;
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
  };

  const handleRemove = (index) => {
    setRoads((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="card flex flex-col bg-white p-3.75! xl:h-87">
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
          Roads
        </h2>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="focus-ring flex h-9.5 cursor-pointer items-center gap-1.5 rounded-full border border-dark-green px-4 text-[14px] font-medium text-dark-green transition-colors duration-300 hover:bg-dark-green hover:text-white"
        >
          <PlusIcon className="h-3.5 w-3.5" />
          New
        </button>
      </div>

      <ul
        ref={listRef}
        className="mt-4 flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto text-base leading-120 scrollbar-none [&::-webkit-scrollbar]:hidden xl:leading-6"
      >
        {roads.map((r, i) => (
          <li
            key={`${r.name}-${i}`}
            className="group flex items-center justify-between gap-3"
          >
            <span className="truncate">{r.name}</span>

            <div className="flex shrink-0 items-center gap-2">
              <span
                style={r.color ? { backgroundColor: r.color } : undefined}
                className={`h-1.75 w-1.75 shrink-0 rounded-full ${r.status ?? ""}`}
              />

              <button
                type="button"
                onClick={() => handleRemove(i)}
                aria-label={`Remove ${r.name}`}
                className="focus-ring hidden cursor-pointer rounded-5 transition-transform hover:scale-110 group-hover:block group-focus-within:block [@media(hover:none)]:block"
              >
                <CloseSquareIcon className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {open && (
        <AddRoadModal onClose={() => setOpen(false)} onAdd={handleAdd} />
      )}
    </div>
  );
}