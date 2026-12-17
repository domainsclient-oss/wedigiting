"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { work } from "@/lib/work";
import { useCalm } from "@/components/motion/use-calm";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const STEP = 3200;

/** Four columns, each starting at a different concept and moving at its own pace. */
const columns = [
  { start: 0, dur: "46s", dir: "up" },
  { start: 2, dur: "38s", dir: "down" },
  { start: 4, dur: "52s", dir: "up" },
  { start: 1, dur: "42s", dir: "down" },
] as const;

function rotate<T>(list: T[], by: number) {
  return [...list.slice(by), ...list.slice(0, by)];
}

/** Ember corner brackets, as in a camera viewfinder. */
function Corners() {
  const base = "absolute size-6 border-ember sm:size-8";
  return (
    <>
      <span className={cn(base, "top-0 left-0 border-t-2 border-l-2")} />
      <span className={cn(base, "top-0 right-0 border-t-2 border-r-2")} />
      <span className={cn(base, "bottom-0 left-0 border-b-2 border-l-2")} />
      <span className={cn(base, "right-0 bottom-0 border-r-2 border-b-2")} />
    </>
  );
}

/**
 * Work banner artwork: the studio's concept pieces drift past on a tilted
 * gallery wall while a viewfinder in the centre frames one concept at a time.
 */
export function GalleryWall() {
  const calm = useCalm();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setActive((a) => (a + 1) % work.length), STEP);
    return () => window.clearInterval(id);
  }, []);

  const current = work[active];

  return (
    <div
      role="img"
      aria-label="An animated gallery wall of Wedigiting's six concepts drifting past, with a viewfinder framing one concept at a time."
      className="absolute inset-0 overflow-hidden bg-char [perspective:1400px]"
    >
      {/* ---------- Wall ---------- */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 grid w-[150%] grid-cols-4 gap-3 [transform-style:preserve-3d] sm:gap-4"
        style={{ transform: "translate(-50%, -50%) rotateX(22deg) rotateZ(-9deg)" }}
      >
        {columns.map((col, c) => {
          const items = rotate(work, col.start);
          return (
            <div key={c}>
              <div
                className="work-col flex flex-col gap-3 sm:gap-4"
                data-dir={col.dir}
                style={{ "--dur": col.dur } as React.CSSProperties}
              >
                {[...items, ...items].map((item, i) => (
                  <div
                    key={`${item.slug}-${i}`}
                    className={cn(
                      "relative aspect-[4/5] shrink-0 overflow-hidden bg-char-2 transition-[filter,opacity] duration-700",
                      item.slug === current.slug ? "opacity-100 grayscale-0" : "opacity-55 grayscale-[60%]",
                    )}
                  >
                    <Image src={item.image.src} alt="" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
                    <span className="absolute bottom-2 left-2 bg-char/70 px-1.5 py-0.5 text-[8px] font-medium tracking-[0.18em] text-paper/70 uppercase backdrop-blur-sm sm:text-[9px]">
                      {String(work.indexOf(item) + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* ---------- Light and vignette ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_50%,transparent_0%,rgb(14_13_12/0.55)_70%,#0e0d0c_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_50%_50%,rgb(255_90_31/0.14),transparent)] mix-blend-screen" />
        <div className="grain absolute inset-0 opacity-[0.08] mix-blend-overlay" />
      </div>

      {/* ---------- Viewfinder ---------- */}
      <div className="absolute top-1/2 left-1/2 h-[58%] w-[46%] -translate-x-1/2 -translate-y-1/2 sm:w-[40%]">
        <motion.div
          className="absolute inset-0"
          animate={calm ? undefined : { scale: [1, 1.025, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Corners />
          <div aria-hidden className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute top-1/2 left-0 h-px w-full bg-paper/50" />
            <span className="absolute top-0 left-1/2 h-full w-px bg-paper/50" />
          </div>

          <div className="absolute -top-7 left-0 flex w-full items-center justify-between text-[0.625rem] font-medium tracking-[0.2em] text-paper/70 uppercase tabular-nums">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 animate-pulse rounded-full bg-ember motion-reduce:animate-none" />
              Concept
            </span>
            <span>
              <span className="text-ember">{String(active + 1).padStart(2, "0")}</span> / {String(work.length).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      </div>

      {/* ---------- Caption ---------- */}
      <div aria-hidden className="absolute inset-x-[5%] bottom-[6%] flex items-end justify-between gap-4">
        <div className="min-w-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={calm ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={calm ? undefined : { y: "-60%", opacity: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <p className="text-[0.625rem] font-medium tracking-[0.2em] text-ember uppercase">
                {current.categories.join(" · ")}
              </p>
              <p className="hero-type mt-1.5 truncate text-[clamp(1.1rem,2.3vw,2rem)] text-paper">{current.title}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="hidden shrink-0 gap-1.5 sm:flex" aria-hidden>
          {work.map((w, i) => (
            <span
              key={w.slug}
              className={cn(
                "h-0.5 transition-[width,background-color] duration-700 ease-[var(--ease)]",
                i === active ? "w-8 bg-ember" : "w-3 bg-paper/25",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
