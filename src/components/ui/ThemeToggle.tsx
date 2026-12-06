// src/components/ui/ThemeToggle.tsx
"use client";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function savedTheme(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage can be blocked (private mode); the switch still works for this visit
  }
}

/**
 * Light/dark switch. The page starts in the theme saved from an earlier visit, or else in the device's
 * setting (a script in <head> applies it before the first paint). Without a saved choice, the page keeps
 * following the device setting when it changes.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setDark(root.classList.contains("dark"));

    const query = window.matchMedia(DARK_QUERY);
    const onDeviceChange = () => {
      if (savedTheme()) return;
      root.classList.toggle("dark", query.matches);
      setDark(query.matches);
    };
    query.addEventListener("change", onDeviceChange);
    return () => query.removeEventListener("change", onDeviceChange);
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // not saved; the choice lasts until the page is reloaded
    }
    setDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-line-strong text-ink transition-colors hover:border-ink",
        className,
      )}
    >
      {/* CSS picks the icon from the `dark` class, so it is right even before React loads. */}
      <Icon name="moon" size={18} className="dark:hidden" />
      <Icon name="sun" size={18} className="hidden dark:block" />
      <span className="sr-only">Dark theme</span>
    </button>
  );
}
