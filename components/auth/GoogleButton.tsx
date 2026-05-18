"use client";

import { ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path fill="#4285F4" d="M21.6 12.23c0-.74-.07-1.45-.19-2.13H12v4.03h5.38a4.6 4.6 0 0 1-1.99 3.02v2.51h3.23c1.89-1.74 2.98-4.3 2.98-7.43Z" />
      <path fill="#34A853" d="M12 22c2.7 0 4.96-.89 6.62-2.34l-3.23-2.51c-.9.6-2.04.95-3.39.95-2.6 0-4.8-1.76-5.59-4.12H3.08v2.59A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.41 13.98a6 6 0 0 1 0-3.96V7.43H3.08a10 10 0 0 0 0 9.14l3.33-2.59Z" />
      <path fill="#EA4335" d="M12 5.9c1.47 0 2.79.5 3.82 1.5l2.87-2.87C16.95 2.91 14.69 2 12 2a10 10 0 0 0-8.92 5.43l3.33 2.59C7.21 7.66 9.4 5.9 12 5.9Z" />
    </svg>
  );
}

export function GoogleButton({ children, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={clsx(
        "focus-ring inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md border border-finjan-copper/35 bg-finjan-cream px-4 py-3 text-sm font-bold uppercase tracking-[0.08em] text-finjan-ink shadow-copper transition hover:-translate-y-0.5 hover:bg-finjan-beige disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
      {...props}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm"><GoogleIcon /></span>
      {children}
    </button>
  );
}
