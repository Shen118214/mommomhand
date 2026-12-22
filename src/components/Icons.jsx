import React from 'react';

/** Minimalist woven paracord knot emblem replacing broken Unicode glyphs */
export function BraidedKnotMark({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.5 21.5C6.5 18.5 6.5 13.5 9.5 10.5C12.5 7.5 17.5 7.5 20.5 10.5L22.5 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M22.5 10.5C25.5 13.5 25.5 18.5 22.5 21.5C19.5 24.5 14.5 24.5 11.5 21.5L9.5 19.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12.5 16C12.5 14.07 14.07 12.5 16 12.5C17.93 12.5 19.5 14.07 19.5 16C19.5 17.93 17.93 19.5 16 19.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Subtle Japanese roof / consignment house mark */
export function CraftHouseMark({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 10.5L12 4L20.5 10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 9.5V19.5H17.5V9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2 19.5V14.5H13.8V19.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Traditional Japanese hanko-inspired subtle terracotta craft seal */
export function CraftSeal({ text = '手作' }) {
  return (
    <span
      className="inline-flex items-center justify-center w-8 h-8 border border-[#8f5a3c]/70 text-[#8f5a3c] font-serif-jp text-[11px] leading-none tracking-tight select-none"
      style={{ writingMode: 'vertical-rl' }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}
