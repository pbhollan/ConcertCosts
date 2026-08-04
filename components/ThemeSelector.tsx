"use client";

import { useEffect, useState } from "react";

export const DAISYUI_THEMES = [
  "light",
  "dark",
  "cupcake",
  "synthwave",
  "forest",
  "dracula",
  "retro",
  "aqua",
] as const;

export type DaisyUITheme = (typeof DAISYUI_THEMES)[number];

const STORAGE_KEY = "concert-cost-tracker-theme";

function applyTheme(theme: DaisyUITheme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function ThemeSelector({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<DaisyUITheme>("light");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as DaisyUITheme | null;
    const initial =
      saved && DAISYUI_THEMES.includes(saved) ? saved : "light";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  function handleChange(nextTheme: DaisyUITheme) {
    setTheme(nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  }

  return (
    <label className={`form-control w-full max-w-xs ${className}`}>
      <div className="label py-0">
        <span className="label-text font-medium">Theme</span>
      </div>
      <select
        className="select select-bordered select-sm w-full capitalize"
        value={theme}
        onChange={(event) => handleChange(event.target.value as DaisyUITheme)}
        aria-label="Choose app theme"
      >
        {DAISYUI_THEMES.map((item) => (
          <option key={item} value={item} className="capitalize">
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ThemeInitializer() {
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as DaisyUITheme | null;
    if (saved && DAISYUI_THEMES.includes(saved)) {
      applyTheme(saved);
    }
  }, []);

  return null;
}
