import React from "react";
import { Link } from "react-router-dom";

/**
 * Top navigation for VetCraft Healthcare.
 * Keep it to two links — the site is small and the contact route is the goal.
 */
const SiteNav = () => {
  return (
    <header className="bg-ink border-b border-white/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 px-5 py-4 sm:px-7">
        <Link to="/" className="flex flex-shrink-0 items-center gap-3">
          <img
            src="/logo.png"
            alt="VetCraft Healthcare"
            width="46"
            height="46"
            className="h-11 w-11 rounded-full bg-white object-contain p-[3px]"
          />
          <span className="block">
            <span className="block font-display text-lg leading-tight font-bold tracking-[0.2px] text-bone sm:text-xl">
              VetCraft <span className="text-brand-light">Healthcare</span>
            </span>
            <span className="mt-[3px] block text-[10px] tracking-[1.4px] text-[#8a8078] uppercase">
              Serving Humanity · Caring Animals
            </span>
          </span>
        </Link>

        <div className="flex-1" />

        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium sm:text-[15px]">
          <a
            href="/#why"
            className="text-[#cfc7bd] transition-colors hover:text-brand-light"
          >
            Why VetCraft
          </a>
          <a
            href="/#contact"
            className="text-[#cfc7bd] transition-colors hover:text-brand-light"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default SiteNav;
