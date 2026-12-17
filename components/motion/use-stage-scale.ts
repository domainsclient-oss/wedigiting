"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scale a fixed-size stage (w × h) to fit its frame, so a composed scene
 * keeps its layout on every screen. Attach `ref` to the frame.
 */
export function useStageScale(w: number, h: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / w, height / h));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);
  return { ref, scale };
}
