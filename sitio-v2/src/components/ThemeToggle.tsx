"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, readTheme, THEME_EVENT, type Theme } from "@/lib/theme";

function subscribe(cb: () => void) {
  window.addEventListener(THEME_EVENT, cb);
  return () => window.removeEventListener(THEME_EVENT, cb);
}

/** Interruptor sol/luna, como una pastilla. */
export function ThemeToggle({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "dark");

  const light = theme === "light";
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => applyTheme(light ? "dark" : "light")}
        aria-label={light ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
        className={`grid size-11 place-items-center rounded-full border border-line text-gold ${className}`}
      >
        {light ? (
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        )}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => applyTheme(light ? "dark" : "light")}
      aria-label={light ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
      title={light ? "Modo oscuro" : "Modo claro"}
      className={`relative inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-line bg-ink/40 p-1 transition-colors duration-300 hover:border-line-strong ${className}`}
    >
      <span
        aria-hidden
        className={`absolute top-1 left-1 size-7 rounded-full bg-gold/20 ring-1 ring-gold/40 transition-transform duration-500 ease-out-quint ${
          light ? "translate-x-0" : "translate-x-[2rem]"
        }`}
      />
      <span className="relative grid size-7 place-items-center" aria-hidden>
        <svg viewBox="0 0 24 24" className={`size-4 transition-colors ${light ? "text-gold" : "text-mist"}`}>
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="relative ml-1 grid size-7 place-items-center" aria-hidden>
        <svg viewBox="0 0 24 24" className={`size-4 transition-colors ${light ? "text-mist" : "text-gold"}`}>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
