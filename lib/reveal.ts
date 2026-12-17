import type { CSSProperties } from "react";

/**
 * Props for a section entrance, observed by <RevealObserver/>.
 * Usage: <h2 {...reveal(1)}>. Steps are 70ms apart.
 */
export function reveal(step = 0, kind: "text" | "picture" = "text") {
  return {
    "data-reveal": kind,
    style: { "--d": `${step * 70}ms` } as CSSProperties,
  };
}
