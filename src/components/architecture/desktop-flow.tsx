"use client";

import { useSyncExternalStore } from "react";

import dynamic from "next/dynamic";

// React Flow is only shown at the lg breakpoint, so smaller screens never
// download it; they get the server-rendered list instead.
const ArchitectureFlow = dynamic(() => import("./flow"), { ssr: false });

// Matches Tailwind's lg breakpoint (64rem), which the CSS uses to show the box.
const query = "(min-width: 64rem)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function DesktopFlow() {
  const isDesktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
  return isDesktop ? <ArchitectureFlow /> : null;
}
