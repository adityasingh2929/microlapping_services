"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "amardeep-theme";

type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const nextTheme: Theme = window.localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
    const frame = window.requestAnimationFrame(() => {
      applyTheme(nextTheme);
      setTheme(nextTheme);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    setTheme(nextTheme);
  };

  const isLight = theme === "light";
  const nextMode = isLight ? "dark" : "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle group inline-flex h-12 items-center gap-2 rounded-full px-2.5 text-[11px] font-medium tracking-[0.12em]"
      aria-label={`Switch to ${nextMode} mode`}
      aria-pressed={isLight}
      title={`Switch to ${nextMode} mode`}
    >
      <span className="theme-toggle__track" aria-hidden>
        <span className="theme-toggle__thumb">
          {isLight ? <Sun size={14} /> : <Moon size={14} />}
        </span>
      </span>
      <span className="hidden sm:inline">{isLight ? "LIGHT" : "DARK"}</span>
      <span className="sr-only" aria-live="polite">
        {isLight ? "Light mode active" : "Dark mode active"}
      </span>
    </button>
  );
}
