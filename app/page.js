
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

const sectionDetails = {
  Tasks: {
    description: "Manage and monitor your waste collection tasks.",
    message: "Your task management workspace is ready.",
  },
  Team: {
    description: "Manage your team and monitor team activities.",
    message: "Your team workspace is ready.",
  },
  Settings: {
    description: "Manage your dashboard preferences and settings.",
    message: "Your settings workspace is ready.",
  },
  Help: {
    description: "Find help and information about using Seqxio.",
    message: "How can we help you?",
  },
  Logout: {
    description: "You have selected the logout option.",
    message: "Logout functionality can be connected to your authentication system.",
  },
};

function SectionView({ title, description, message }) {
  return (
    <div className="mt-6 flex min-h-75 flex-col gap-5">

      <div className="rounded-20 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-dark-green">
          {title}
        </h2>

        <p className="mt-2 text-sm text-muted sm:text-base">
          {description}
        </p>

        <div className="mt-8 rounded-15 border border-gray-100 bg-surface p-6">
          <h3 className="text-lg font-medium">
            {message}
          </h3>

          <p className="mt-2 text-sm text-muted">
            This section is displayed inside your existing dashboard.
          </p>
        </div>
      </div>

    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");

  const handleNavigation = (item) => {
    setActiveItem(item);
  };

  const renderContent = () => {
    switch (activeItem) {
      case "Dashboard":
        return (
          <>
            <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

              <div className="min-w-0">
                <h1 className="text-[30px] font-medium leading-[1.1] sm:text-[36px] xl:text-[40px]">
                  Dashboard
                </h1>

                <p className="mt-2 text-sm leading-5 text-muted sm:text-base">
                  Monitor and manage waste collection operations in real-time.
                </p>
              </div>

              <div className="flex w-full shrink-0 flex-wrap gap-2 sm:w-auto sm:gap-3">

                <button className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-medium text-white transition hover:brightness-125 sm:h-12 sm:flex-none sm:min-w-36 sm:text-base">
                  <Plus size={16} />
                  Add Project
                </button>

                <button className="h-11 min-w-0 flex-1 rounded-full border border-brand bg-white px-4 text-sm font-medium text-brand transition hover:bg-brand hover:text-white sm:h-12 sm:flex-none sm:min-w-32 sm:text-base">
                  Import Data
                </button>

              </div>
            </div>

            <div className="mt-5 min-w-0 sm:mt-6">

              <StatsCards />

              <section className="mt-3 grid min-w-0 grid-cols-1 gap-4 2xl:grid-cols-[minmax(0,1fr)_minmax(260px,24%)]">

                <div className="grid min-w-0 grid-cols-1 gap-x-3.5 gap-y-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">

                  <div className="min-w-0">
                    <ProjectProgress />
                  </div>

                  <div className="min-w-0">
                    <MapCard />
                  </div>

                  <div className="min-w-0">
                    <CalendarCard />
                  </div>

                  <div className="min-w-0">
                    <RecentPhotos />
                  </div>

                </div>

                <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 2xl:flex 2xl:flex-col">

                  <div className="min-h-65 min-w-0 2xl:flex-1">
                    <RoadsCard />
                  </div>

                  <div className="min-h-48.75 min-w-0">
                    <TimeTracker />
                  </div>

                </div>

              </section>
            </div>
          </>
        );

      case "Calendar":
        return (
          <>
            <h1 className="text-[30px] font-medium sm:text-[36px]">
              Calendar
            </h1>

            <p className="mt-2 text-sm text-muted">
              View and manage your schedule.
            </p>

            <div className="mt-6">
              <CalendarCard />
            </div>
          </>
        );

      case "Analytics":
        return (
          <>
            <h1 className="text-[30px] font-medium sm:text-[36px]">
              Analytics
            </h1>

            <p className="mt-2 text-sm text-muted">
              Monitor your waste collection performance.
            </p>

            <div className="mt-6">
              <StatsCards />

              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <ProjectProgress />
                <MapCard />
              </div>
            </div>
          </>
        );

      case "Reports":
        return (
          <>
            <h1 className="text-[30px] font-medium sm:text-[36px]">
              Reports
            </h1>

            <p className="mt-2 text-sm text-muted">
              View project progress and collection reports.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <ProjectProgress />
              <RecentPhotos />
            </div>
          </>
        );

      default:
        return (
          <SectionView
            title={activeItem}
            description={sectionDetails[activeItem]?.description || ""}
            message={sectionDetails[activeItem]?.message || ""}
          />
        );
    }
  };

  return (
    <div className="flex h-dvh w-full min-w-0 items-start gap-4 overflow-hidden px-4 py-3">

      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeItem={activeItem}
        onNavigate={handleNavigation}
      />

      <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col">

        <Topbar onMenuClick={() => setMenuOpen(true)} />

        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden rounded-30 bg-surface p-4 sm:p-5.5">

          {renderContent()}

        </main>

      </div>
    </div>
  );
}
