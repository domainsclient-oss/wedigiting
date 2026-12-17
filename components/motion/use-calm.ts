"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * True when the visitor prefers reduced motion. Unlike Motion's useReducedMotion,
 * the server render and the first client render both read false, so markup that
 * depends on it hydrates without a mismatch; the real value applies right after.
 */
export function useCalm() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
