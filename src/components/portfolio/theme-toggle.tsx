"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "mk-portfolio-v8";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme,
    () => "dark"
  );
  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  function handleToggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    root.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private browsing / restricted environment).
    }
  }

  return (
    <button
      type="button"
      className="pf-square pf-square-bordered pf-mode pf-focus"
      onClick={handleToggle}
      aria-label={label}
      title={label}
    >
      <Sun className="pf-icon pf-mode-sun" strokeWidth={1.8} aria-hidden="true" />
      <Moon className="pf-icon pf-mode-moon" strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
