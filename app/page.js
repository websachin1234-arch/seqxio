"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatsCards from "../components/StatsCards";
import ProjectProgress from "../components/ProjectProgress";
import MapCard from "../components/MapCard";
import RoadsCard from "../components/RoadsCard";
import CalendarCard from "../components/CalendarCard";
import RecentPhotos from "../components/RecentPhotos";
import TimeTracker from "../components/TimeTracker";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex h-dvh items-start gap-4 overflow-hidden px-4 py-3">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col">
        <Topbar onMenuClick={() => setMenuOpen(true)} />

        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto rounded-30 bg-surface p-4 sm:p-5.5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-[30px] font-medium leading-[1.1] sm:text-[36px] xl:text-[40px]">
                Dashboard
              </h1>

              <p className="mt-2 text-sm leading-5 text-muted sm:text-base">
                Monitor and manage waste collection operations in real-time.
              </p>
            </div>

            <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:gap-3">
              <button className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-medium text-white transition hover:brightness-125 sm:h-12 sm:flex-none sm:min-w-36 sm:text-base">
                <Plus size={16} />
                Add Project
              </button>

              <button className="h-11 min-w-0 flex-1 rounded-full border border-brand bg-white px-4 text-sm font-medium text-brand transition hover:bg-brand hover:text-white sm:h-12 sm:flex-none sm:min-w-32 sm:text-base">
                Import Data
              </button>
            </div>
          </div>

          <div className="mt-5 sm:mt-6">
            <StatsCards />

            <section className="mt-3 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(220px,24%)]">
              <div className="mt-0 grid min-w-0 grid-cols-1 gap-x-3.5 gap-y-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <ProjectProgress />
                <MapCard />
                <CalendarCard />
                <RecentPhotos />
              </div>

              <div className="mt-0 grid grid-cols-1 gap-4 md:grid-cols-2 xl:flex xl:flex-col">
                <div className="min-h-65 xl:flex-1">
                  <RoadsCard />
                </div>

                <div className="min-h-48.75">
                  <TimeTracker />
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}