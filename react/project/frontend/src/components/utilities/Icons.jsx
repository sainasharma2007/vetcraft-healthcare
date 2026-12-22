import React from "react";

export const WheatIcon = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    width="26"
    height="26"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 21V8" />
    <path d="M12 8c0-2.8 1.9-4.8 4-4.8 0 2.8-1.9 4.8-4 4.8Z" />
    <path d="M12 8c0-2.8-1.9-4.8-4-4.8 0 2.8 1.9 4.8 4 4.8Z" />
    <path d="M12 14.5c0-2.8 1.9-4.8 4-4.8 0 2.8-1.9 4.8-4 4.8Z" />
    <path d="M12 14.5c0-2.8-1.9-4.8-4-4.8 0 2.8 1.9 4.8 4 4.8Z" />
  </svg>
);

export const CapsuleIcon = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    width="26"
    height="26"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m9.5 14.5 5-5" />
    <rect
      x="2.5"
      y="8.5"
      width="19"
      height="7"
      rx="3.5"
      transform="rotate(-45 12 12)"
    />
  </svg>
);

export const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

/** Faint bovine head, drawn as line art. Used as a watermark. */
export const CattleMark = ({ className }) => (
  <svg
    viewBox="0 0 120 100"
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M34 30C22 22 12 24 8 34c6-2 12 0 16 6" />
    <path d="M86 30c12-8 22-6 26 4-6-2-12 0-16 6" />
    <path d="M28 42c-12-2-20 4-18 12 6 0 12-2 18-4" />
    <path d="M92 42c12-2 20 4 18 12-6 0-12-2-18-4" />
    <path d="M34 30c-4 14-4 26 2 36 6 12 16 18 24 18s18-6 24-18c6-10 6-22 2-36-12-6-40-6-52 0Z" />
    <path d="M46 66c0-8 28-8 28 0 0 10-8 16-14 16s-14-6-14-16Z" />
    <circle cx="45" cy="48" r="2.6" fill="currentColor" stroke="none" />
    <circle cx="75" cy="48" r="2.6" fill="currentColor" stroke="none" />
  </svg>
);
