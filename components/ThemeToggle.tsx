"use client";

import { useSyncExternalStore } from "react";
import { isDarkTheme, setTheme, subscribeToTheme } from "@/lib/theme";

// One icon that morphs: the moon is a disc with a bite out of it, and it becomes
// the sun as the disc shrinks, the bite slides off and the rays grow. globals.css
// drives it from data-theme, so it's correct before React loads.
export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeToTheme, isDarkTheme, () => false);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark theme"
      aria-pressed={dark}
      onClick={() => setTheme(isDarkTheme() ? "light" : "dark")}
    >
      <svg className="theme-toggle-icon" viewBox="0 0 24 24" aria-hidden="true">
        <mask id="theme-toggle-mask">
          <rect width="24" height="24" fill="white" />
          <circle className="theme-toggle-bite" cx="16.5" cy="7.5" r="7.5" fill="black" />
        </mask>
        <g mask="url(#theme-toggle-mask)">
          <circle className="theme-toggle-disc" cx="12" cy="12" r="9" />
        </g>
        <path
          className="theme-toggle-rays"
          d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"
        />
      </svg>
    </button>
  );
}
