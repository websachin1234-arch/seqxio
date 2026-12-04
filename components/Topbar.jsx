"use client";

import { Search, Mail, Bell, Menu } from "lucide-react";
import Image from "next/image";

export default function Topbar({ onMenuClick }) {
  return (
    <div className="mb-4 flex h-17.5 items-center gap-3 rounded-30 bg-surface px-3 sm:h-21.25 sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open menu"
        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-dark-green lg:hidden"
      >
        <Menu size={22} />
      </button>

      <div className="flex h-11 min-w-0 flex-1 items-center rounded-full bg-white sm:h-11.5 sm:max-w-79">
        <Search size={22} className="ml-4 shrink-0 text-light-black" />

        <input
          type="text"
          placeholder="Search task"
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] text-light-black outline-none placeholder:text-light-black"
        />

        <span className="mr-3 hidden h-6.5 w-full max-w-11.5 items-center justify-center rounded-5 bg-[#E9E9E9] text-[12px] font-medium text-black sm:flex">
          ⌘F
        </span>
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
        <button className="hidden h-12.5 w-12.5 items-center justify-center rounded-full bg-white text-ink transition hover:bg-brand-dark hover:text-white sm:flex cursor-pointer">
          <Mail size={22} />
        </button>

        <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition hover:bg-brand-dark hover:text-white sm:h-12.5 sm:w-12.5 cursor-pointer">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          <Image
            width={50}
            height={50}
            src="/assets/images/webp/logo.webp"
            alt="Ciara Thomas"
            className="h-11 w-11 rounded-full object-cover sm:h-12.5 sm:w-12.5"
          />

          <div className="hidden leading-[1.2] md:block">
            <p className="text-base font-semibold text-black">Ciara Thomas</p>

            <p className="text-base font-light text-light-black">
              cthomas@mail.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}