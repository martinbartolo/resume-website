"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

import { Button } from "~/components/ui/button";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  const toggle = () => {
    // Read the live class rather than resolvedTheme from the last render, so
    // a second click before the transition callback has run still flips back.
    const flip = () =>
      setTheme(
        document.documentElement.classList.contains("dark") ? "light" : "dark",
      );
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!("startViewTransition" in document) || reduceMotion) {
      flip();
      return;
    }

    // The browser snapshots the old page, the theme flips, and it crossfades
    // to the new page in one pass. next-themes applies the class in an
    // effect, so flushSync makes React commit (and run that effect) inside
    // the callback, before the new snapshot is taken.
    document.startViewTransition(() => flushSync(flip));
  };

  // The .dark class picks which icon and label show, so the server markup is
  // already correct and nothing flashes or mismatches on hydration.
  return (
    <Button variant="ghost" size="icon" className="-mr-2" onClick={toggle}>
      <Moon className="dark:hidden" aria-hidden="true" />
      <Sun className="hidden dark:block" aria-hidden="true" />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:inline">Switch to light mode</span>
    </Button>
  );
}
