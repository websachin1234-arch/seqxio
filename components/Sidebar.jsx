
"use client";

import { useEffect } from "react";
import Image from "next/image";
import Icons from "./common/Icons";

const menu = [
  { label: "Dashboard", icon: "dashboard" },
  { label: "Tasks", icon: "tasks", badge: "12+" },
  { label: "Calendar", icon: "calendar" },
  { label: "Analytics", icon: "analytics" },
  { label: "Reports", icon: "reports" },
  { label: "Team", icon: "team" },
];

const general = [
  { label: "Settings", icon: "settings" },
  { label: "Help", icon: "help" },
  { label: "Logout", icon: "logout" },
];

const NavItem = ({
  label,
  icon,
  active,
  badge,
  onNavigate,
  onClose,
}) => (
  <li className="relative">
    {active && (
      <span className="absolute -left-5.5 top-1/2 h-10 w-2.25 -translate-y-1/2 rounded-r-full bg-gg1" />
    )}

    <button
      type="button"
      onClick={() => {
        onNavigate(label);
        onClose?.();
      }}
      aria-current={active ? "page" : undefined}
      className={`focus-ring cursor-pointer w-full flex items-center gap-3 rounded-10 py-1.25 text-left text-[20px] xl:leading-6 leading-100 transition-colors hover:text-dark-green ${
        active ? "font-medium text-black" : "text-light-emerald"
      }`}
    >
      <span className="flex h-6.5 w-6.5 shrink-0 items-center justify-center">
        <Icons icon={icon} />
      </span>

      <span>{label}</span>

      {badge && (
        <span className="ml-auto rounded-5 bg-dark-green text-[10px] max-w-7 w-full h-5.75 flex items-center justify-center font-medium leading-100 text-white">
          {badge}
        </span>
      )}
    </button>
  </li>
);

const SideBar = ({
  open,
  onClose,
  activeItem = "Dashboard",
  onNavigate = () => {},
}) => {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    const mq = window.matchMedia("(max-width: 1023px)");
    const originalOverflow = document.body.style.overflow;

    const applyLock = () => {
      document.body.style.overflow = mq.matches
        ? "hidden"
        : originalOverflow;
    };

    applyLock();
    mq.addEventListener("change", applyLock);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      mq.removeEventListener("change", applyLock);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden overscroll-contain touch-none ${
          open
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-66! shrink-0 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex-col overflow-y-auto overscroll-contain bg-custom-gray p-6 transition-transform duration-300 lg:sticky lg:top-4 lg:z-20 lg:h-[calc(100dvh-2rem)] lg:w-(--sidebar-width) lg:translate-x-0 lg:rounded-30 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="focus-ring absolute right-4 top-4 rounded-full p-1 text-dark-green lg:hidden"
        >
          <Icons icon="close" />
        </button>

        <a href="">
          <Image
            src="/assets/images/svg/avtar.svg"
            alt="Seqxio"
            width={180}
            height={63}
            priority
            className="h-auto w-45 mt-4"
          />
        </a>

        <nav
          className="mt-22.5 flex flex-1 flex-col"
          aria-label="Main"
        >
          <p className="mb-3 text-base xl:leading-6 leading-120 text-light-emerald">
            MENU
          </p>

          <ul className="flex flex-col gap-1.5">
            {menu.map((item) => (
              <NavItem
                key={item.label}
                {...item}
                active={activeItem === item.label}
                onNavigate={onNavigate}
                onClose={onClose}
              />
            ))}
          </ul>

          <p className="mb-3 mt-17.5 text-base xl:leading-6 leading-120 text-light-emerald">
            GENERAL
          </p>

          <ul className="flex flex-col gap-1.5">
            {general.map((item) => (
              <NavItem
                key={item.label}
                {...item}
                active={activeItem === item.label}
                onNavigate={onNavigate}
                onClose={onClose}
              />
            ))}
          </ul>
        </nav>

        <div className="mt-8 sidebar-download rounded-15 bg-black max-w-54 w-full bg-cover bg-center p-4 text-white">
          <Icons icon="gear-circle" className="h-6 w-6" />

          <p className="mt-2 text-[17px] leading-120 font-light">
            <span className="font-semibold">Download</span> our
            <br />
            Mobile App
          </p>

          <p className="mt-2 text-[13px] leading-100 text-white">
            Stay on track.
          </p>

          <button
            type="button"
            className="focus-ring cursor-pointer mt-4 h-9.5 w-full rounded-full bg-dark-green text-[14px] font-medium text-white transition-colors hover:bg-bright-green"
          >
            Download
          </button>
        </div>
      </aside>
    </>
  );
};

export default SideBar;
