"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/* Client names on a slow loop, alternating solid and outline type.
   The second copy exists only to make the loop seamless (aria-hidden).
   WCAG 2.2.2: a real Pause/Play button stops the motion for touch and
   keyboard users (hover and focus also pause it). Under reduced motion
   the CSS wraps the first copy, hides the second, and hides the button. */
export function ClientMarquee({ names }: { names: string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={cn("hx-marquee", paused && "paused")} role="region" aria-label="Clients">
      <ul className="hx-marquee-track display">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
        {names.map((n) => (
          <li key={`dup-${n}`} aria-hidden="true">
            {n}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="hx-marquee-toggle"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        <span className="sr-only">{paused ? "Play" : "Pause"} scrolling client names</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M7 4.5v15l12.5-7.5z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
        </svg>
      </button>
    </div>
  );
}
