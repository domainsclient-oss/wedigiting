import { animate } from "motion/react";

let glide: { stop: () => void } | null = null;

/**
 * Quick glide to an in-page section by id. The browser's own smooth scroll
 * slows down over long distances, so this drives the scroll itself and caps
 * the trip at well under a second. A wheel or touch from the reader takes over
 * at once. Honours reduced motion and the section's scroll-margin, and keeps
 * the address bar's #hash in step without adding a history entry.
 *
 * `instant` jumps straight there: used when arriving from another page.
 */
export function scrollToHash(hash: string, { instant = false }: { instant?: boolean } = {}) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const el = id ? document.getElementById(id) : null;
  if (!el) return false;

  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const target = Math.min(max, Math.max(0, el.getBoundingClientRect().top + window.scrollY - margin));
  const from = window.scrollY;
  const distance = Math.abs(target - from);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  glide?.stop();
  window.history.replaceState(window.history.state, "", `#${id}`);

  if (instant || reduce || distance < 2) {
    window.scrollTo(0, target);
    return true;
  }

  glide = animate(from, target, {
    duration: Math.min(0.7, 0.3 + distance / 8000),
    ease: [0.22, 1, 0.36, 1],
    onUpdate: (v) => window.scrollTo(0, v),
  });
  const cancel = () => glide?.stop();
  window.addEventListener("wheel", cancel, { once: true, passive: true });
  window.addEventListener("touchstart", cancel, { once: true, passive: true });
  return true;
}

/** Splits "/path#hash" into its parts. */
export function splitHref(href: string) {
  const [path, hash = ""] = href.split("#");
  return { path: path || "/", hash };
}
