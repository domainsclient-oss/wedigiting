"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------
   Helpers
------------------------------------------------------------------- */

/** Steps through 0..count-1 every `ms` while `run` is true; holds otherwise. */
function usePhase(count: number, ms: number, run: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setI((p) => (p + 1) % count), ms);
    return () => window.clearInterval(id);
  }, [count, ms, run]);
  return i;
}

/** A number that counts up to `to` each time `cycle` changes while running. */
function useCountUp(to: number, run: boolean, cycle: number) {
  const mv = useMotionValue(to);
  const rounded = useTransform(mv, (v) => Math.round(v));
  useEffect(() => {
    if (!run) {
      mv.set(to);
      return;
    }
    mv.set(0);
    const c = animate(mv, to, { duration: 2.2, ease });
    return () => c.stop();
  }, [mv, to, run, cycle]);
  return rounded;
}

/** Glass chip that floats half outside the frame. */
export function SceneChip({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease, delay: 0.7 }}
      className={cn(
        "absolute -top-5 z-20 flex items-center gap-3 bg-char/80 px-4 py-3 text-[0.6875rem] font-medium tracking-[0.18em] whitespace-nowrap text-paper uppercase shadow-[0_18px_50px_-12px_rgb(0_0_0/0.7)] ring-1 ring-paper/15 backdrop-blur-md md:top-8",
        side === "right" ? "right-3 md:-right-8" : "right-3 md:right-auto md:-left-8",
      )}
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-3"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Live({ run }: { run: boolean }) {
  return (
    <span className="relative flex size-2">
      {run && <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-70" />}
      <span className={cn("relative size-2 rounded-full", run ? "bg-ember" : "bg-paper/40")} />
    </span>
  );
}

/* ------------------------------------------------------------------
   01 Discover: a focus reticle studies the board and tags insights
------------------------------------------------------------------- */

const spots = [
  { x: 26, y: 32, label: "Audience" },
  { x: 70, y: 40, label: "Goals" },
  { x: 44, y: 70, label: "Challenges" },
];

function DiscoverScene({ run }: { run: boolean }) {
  const i = usePhase(spots.length, 2100, run);
  const s = spots[i];
  return (
    <>
      {/* Sweeping scan band */}
      {run && (
        <motion.div
          className="absolute inset-x-0 h-[28%]"
          initial={{ top: "-28%" }}
          animate={{ top: ["-28%", "100%"] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ember/10 to-ember/25" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-ember/80 shadow-[0_0_12px_2px_rgb(255_90_31/0.6)]" />
        </motion.div>
      )}

      {/* Faint markers on every spot already studied */}
      {spots.map((p, k) => (
        <motion.span
          key={p.label}
          className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={{ opacity: k === i ? 0 : 0.55, scale: k === i ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        />
      ))}

      {/* Reticle */}
      <motion.div
        initial={false}
        animate={{ left: `${s.x}%`, top: `${s.y}%` }}
        transition={{ duration: 1.1, ease }}
        className="absolute aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          className="absolute inset-0"
          animate={run ? { scale: [1.25, 1], opacity: [0, 1] } : { scale: 1, opacity: 0.6 }}
          transition={{ duration: 0.9, ease }}
          key={run ? i : "still"}
        >
          {(["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"] as const).map((c) => (
            <span key={c} className={cn("absolute size-[24%] border-ember", c)} />
          ))}
          <span className="absolute inset-[12%] border border-ember/25" />
        </motion.div>
        <span className="absolute top-1/2 left-1/2 size-2 -translate-1/2 rounded-full bg-ember shadow-[0_0_14px_3px_rgb(255_90_31/0.7)]" />
        <span className="absolute top-1/2 left-1/2 h-px w-[40%] -translate-1/2 bg-ember/50" />
        <span className="absolute top-1/2 left-1/2 h-[40%] w-px -translate-1/2 bg-ember/50" />

        <div className="absolute top-full left-[60%] mt-2">
          <AnimatePresence mode="wait">
            <motion.span
              key={s.label}
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease, delay: run ? 0.55 : 0 }}
              className="block bg-ember px-2 py-1 text-[0.625rem] font-semibold tracking-[0.16em] whitespace-nowrap text-char uppercase"
            >
              {s.label}
            </motion.span>
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

function DiscoverChip({ run }: { run: boolean }) {
  const i = usePhase(spots.length, 2100, run);
  return (
    <>
      <Live run={run} />
      <span className="text-paper/60">Insights</span>
      <span className="flex overflow-hidden tabular-nums">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={i}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-block text-ember"
          >
            0{i + 1}
          </motion.span>
        </AnimatePresence>
        <span className="ml-[0.5ch] text-paper/50">/ 03</span>
      </span>
    </>
  );
}

/* ------------------------------------------------------------------
   02 Strategize: a roadmap draws itself across the planning wall
------------------------------------------------------------------- */

const route = "M8,84 C26,84 22,58 38,58 S58,40 66,40 S82,18 90,16";
const milestones = [
  { x: 8, y: 84, label: "Audit" },
  { x: 38, y: 58, label: "Position" },
  { x: 66, y: 40, label: "Roadmap" },
  { x: 90, y: 16, label: "Launch" },
];
const DRAW = 5.5; // seconds per loop

function StrategizeScene({ run }: { run: boolean }) {
  return (
    <>
      <div className="absolute inset-0 bg-char/25" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path d={route} fill="none" stroke="rgb(239 238 234 / 0.3)" strokeWidth={1.5} strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        <motion.path
          d={route}
          fill="none"
          stroke="var(--color-ember)"
          strokeWidth={2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ filter: "drop-shadow(0 0 6px rgb(255 90 31 / 0.8))" }}
          initial={false}
          animate={run ? { pathLength: [0, 1, 1, 1], opacity: [1, 1, 1, 0] } : { pathLength: 1, opacity: 0.7 }}
          transition={run ? { duration: DRAW, times: [0, 0.5, 0.88, 1], repeat: Infinity, ease: "easeInOut" } : { duration: 0.6 }}
        />
      </svg>

      {milestones.map((m, k) => {
        const t = (k / (milestones.length - 1)) * 0.5;
        const last = k === milestones.length - 1;
        return (
          <div key={m.label} className="absolute" style={{ left: `${m.x}%`, top: `${m.y}%` }}>
            <motion.span
              className={cn(
                "absolute top-0 left-0 block -translate-1/2 rounded-full border-2 border-ember bg-char",
                last ? "size-4" : "size-3",
              )}
              initial={false}
              animate={run ? { scale: [0, 0, 1.4, 1, 1, 0] } : { scale: 1 }}
              transition={
                run
                  ? { duration: DRAW, times: [0, Math.max(t - 0.001, 0), t + 0.04, t + 0.08, 0.88, 1], repeat: Infinity }
                  : { duration: 0.4 }
              }
            />
            {last && (
              <span className="absolute top-0 left-0 block size-12 -translate-1/2 animate-[spin_9s_linear_infinite] rounded-full border border-dashed border-ember/70" />
            )}
            <motion.span
              className={cn(
                "absolute block bg-char/80 px-2 py-1 text-[0.625rem] font-semibold tracking-[0.16em] whitespace-nowrap text-paper uppercase ring-1 ring-paper/15 backdrop-blur-sm",
                // Audit sits low in the frame, so its tag goes above the dot to clear the caption.
                k === 2 ? "top-3 left-2" : "bottom-3 left-2",
                last && "top-5 right-3 left-auto",
              )}
              initial={false}
              animate={run ? { opacity: [0, 0, 1, 1, 0], y: [6, 6, 0, 0, 0] } : { opacity: 0.8, y: 0 }}
              transition={
                run
                  ? { duration: DRAW, times: [0, t + 0.03, t + 0.1, 0.86, 0.95], repeat: Infinity }
                  : { duration: 0.4 }
              }
            >
              <span className="mr-1.5 text-ember">0{k + 1}</span>
              {m.label}
            </motion.span>
          </div>
        );
      })}
    </>
  );
}

function StrategizeChip({ run }: { run: boolean }) {
  return (
    <>
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
        <circle cx="12" cy="12" r="10.5" fill="none" stroke="rgb(239 238 234 / 0.4)" strokeWidth="1.2" />
        <motion.g
          style={{ originX: "12px", originY: "12px" }}
          animate={run ? { rotate: [-70, 35, -12, 6, 0] } : { rotate: 0 }}
          transition={run ? { duration: 3.2, repeat: Infinity, repeatDelay: 1.6, ease: "easeOut" } : {}}
        >
          <path d="M12 3.5 L14.2 12 L12 12 Z" fill="var(--color-ember)" />
          <path d="M12 20.5 L9.8 12 L12 12 Z" fill="rgb(239 238 234 / 0.6)" />
        </motion.g>
      </svg>
      <span className="text-paper/60">Direction</span>
      <span className="text-ember">Set</span>
    </>
  );
}

/* ------------------------------------------------------------------
   03 Create: a wireframe resolves into a finished interface
------------------------------------------------------------------- */

const blocks = [
  { cls: "h-[9%] w-full", fill: "rgb(239 238 234 / 0.85)" },
  { cls: "h-[30%] w-[72%]", fill: "var(--color-ember)" },
  { cls: "h-[6%] w-[48%]", fill: "rgb(239 238 234 / 0.7)" },
  { cls: "h-[6%] w-[30%]", fill: "rgb(239 238 234 / 0.45)" },
];
const cursorPath = {
  left: ["78%", "40%", "40%", "70%", "70%", "30%", "78%"],
  top: ["80%", "34%", "34%", "72%", "72%", "88%", "80%"],
};

function CreateScene({ run }: { run: boolean }) {
  // 0: wireframe, 1: designing, 2: finished
  const phase = usePhase(3, 1700, run);
  const built = !run || phase > 0;
  return (
    <>
      {/* Blueprint grid */}
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(rgb(255_90_31/0.16)_1px,transparent_1px),linear-gradient(90deg,rgb(255_90_31/0.16)_1px,transparent_1px)] bg-[size:22px_22px]"
        animate={{ opacity: run && phase === 0 ? 0.9 : 0.25 }}
        transition={{ duration: 0.8 }}
      />

      {/* The screen being made */}
      <motion.div
        className="absolute right-[7%] bottom-[14%] flex aspect-[4/3] w-[62%] flex-col bg-char/75 shadow-[0_30px_60px_-15px_rgb(0_0_0/0.8)] ring-1 ring-paper/20 backdrop-blur-md"
        animate={run ? { y: [0, -6, 0], rotate: [-1.2, 0.4, -1.2] } : { y: 0, rotate: 0 }}
        transition={{ duration: 6, repeat: run ? Infinity : 0, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-1 border-b border-paper/10 px-2 py-1.5">
          {[0, 1, 2].map((d) => (
            <span key={d} className={cn("size-1.5 rounded-full", d === 0 ? "bg-ember" : "bg-paper/30")} />
          ))}
          <span className="ml-2 h-1.5 flex-1 rounded-full bg-paper/10" />
        </div>
        <div className="relative flex flex-1 flex-col gap-[5%] p-[6%]">
          {blocks.map((b, k) => (
            <motion.span
              key={k}
              className={cn("block border border-dashed", b.cls)}
              initial={false}
              animate={
                built
                  ? { backgroundColor: b.fill, borderColor: "rgba(0,0,0,0)", scaleX: 1 }
                  : { backgroundColor: "rgba(0,0,0,0)", borderColor: "rgb(239 238 234 / 0.55)", scaleX: [0, 1] }
              }
              style={{ originX: 0 }}
              transition={{ duration: 0.55, ease, delay: k * 0.12 }}
            />
          ))}
          <div className="mt-auto grid h-[22%] grid-cols-3 gap-[5%]">
            {[0, 1, 2].map((c) => (
              <motion.span
                key={c}
                className="block border border-dashed"
                initial={false}
                animate={
                  built
                    ? { backgroundColor: "rgb(239 238 234 / 0.16)", borderColor: "rgb(239 238 234 / 0.25)", opacity: 1 }
                    : { backgroundColor: "rgba(0,0,0,0)", borderColor: "rgb(239 238 234 / 0.55)", opacity: [0, 1] }
                }
                transition={{ duration: 0.5, ease, delay: 0.45 + c * 0.1 }}
              />
            ))}
          </div>
        </div>

        {/* Pointer at work */}
        {run && (
          <motion.div
            className="absolute z-10"
            initial={{ left: cursorPath.left[0], top: cursorPath.top[0] }}
            animate={cursorPath}
            transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", times: [0, 0.2, 0.3, 0.5, 0.6, 0.8, 1] }}
          >
            <motion.span
              className="absolute top-0 left-0 size-6 -translate-1/2 rounded-full border border-ember"
              animate={{ scale: [0, 0, 1.6, 0, 0, 1.6, 0], opacity: [0, 0, 0.9, 0, 0, 0.9, 0] }}
              transition={{ duration: 5.1, repeat: Infinity, times: [0, 0.2, 0.28, 0.32, 0.5, 0.58, 0.62] }}
            />
            <svg viewBox="0 0 16 16" className="size-4 drop-shadow-[0_2px_4px_rgb(0_0_0/0.6)]" aria-hidden>
              <path d="M1 1 L1 13 L4.5 9.8 L7 15 L9 14 L6.6 9 L11.5 9 Z" fill="var(--color-paper)" stroke="var(--color-char)" strokeWidth="1" />
            </svg>
          </motion.div>
        )}
      </motion.div>

      {/* Spec readout */}
      <motion.span
        className="absolute top-[9%] left-[7%] font-mono text-[0.625rem] tracking-[0.12em] text-ember uppercase"
        animate={{ opacity: run ? [0.4, 1, 0.4] : 0.6 }}
        transition={{ duration: 2.4, repeat: run ? Infinity : 0 }}
      >
        Grid 12 / 24px
      </motion.span>
    </>
  );
}

function CreateChip({ run }: { run: boolean }) {
  const phase = usePhase(3, 1700, run);
  const label = !run ? "Shipped" : ["Wireframe", "Designing", "Shipped"][phase];
  return (
    <>
      <Live run={run} />
      <span className="text-paper/60">Build</span>
      <span className="relative flex min-w-[9ch] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={label}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="inline-block text-ember"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

/* ------------------------------------------------------------------
   04 Grow: a performance line climbs and the number keeps rising
------------------------------------------------------------------- */

const growLine = "M0,52 C10,50 14,44 22,45 S34,36 42,38 S56,24 64,26 S80,10 100,4";
const growArea = `${growLine} L100,60 L0,60 Z`;
const bars = [22, 30, 26, 40, 48, 58, 72];

function GrowScene({ run }: { run: boolean }) {
  const cycle = usePhase(1000, 4200, run);
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-char/85 via-char/40 to-transparent" />

      {/* Rising bars */}
      <div className="absolute bottom-[20%] left-[6%] flex h-[30%] w-[32%] items-end gap-[6%] border-b border-paper/20">
        {bars.map((h, k) => (
          <motion.span
            key={`${cycle}-${k}`}
            className={cn("block flex-1 origin-bottom", k === bars.length - 1 ? "bg-ember" : "bg-paper/35")}
            style={{ height: `${h}%` }}
            initial={run ? { scaleY: 0 } : false}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.15 + k * 0.08 }}
          />
        ))}
      </div>

      {/* Trend line */}
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[16%] h-[54%] w-full overflow-visible">
        <defs>
          <linearGradient id="grow-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgb(255 90 31)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="rgb(255 90 31)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          key={`area-${cycle}`}
          d={growArea}
          fill="url(#grow-fill)"
          initial={run ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
        />
        <motion.path
          key={`line-${cycle}`}
          d={growLine}
          fill="none"
          stroke="var(--color-ember)"
          strokeWidth={2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ filter: "drop-shadow(0 0 6px rgb(255 90 31 / 0.85))" }}
          initial={run ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </svg>

      {/* Peak marker */}
      <motion.div
        key={`peak-${cycle}`}
        className="absolute right-[3%] bottom-[66%]"
        initial={run ? { opacity: 0, scale: 0 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease, delay: 2.1 }}
      >
        <span className="absolute top-0 left-0 block size-3 -translate-1/2 rounded-full bg-ember shadow-[0_0_18px_5px_rgb(255_90_31/0.7)]" />
        {run && <span className="absolute top-0 left-0 block size-3 -translate-1/2 animate-ping rounded-full bg-ember" />}
      </motion.div>
    </>
  );
}

function GrowChip({ run }: { run: boolean }) {
  const cycle = usePhase(1000, 4200, run);
  const n = useCountUp(148, run, cycle);
  return (
    <>
      <svg viewBox="0 0 16 16" className="size-4 text-ember" aria-hidden>
        <path d="M2 12 L6 8 L9 10.5 L14 4.5 M10 4.5 H14 V8.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-paper/60">Growth</span>
      <span className="text-ember tabular-nums">
        +<motion.span>{n}</motion.span>%
      </span>
    </>
  );
}

/* ------------------------------------------------------------------
   Registry
------------------------------------------------------------------- */

export const scenes = {
  Discover: { Scene: DiscoverScene, Chip: DiscoverChip },
  Strategize: { Scene: StrategizeScene, Chip: StrategizeChip },
  Create: { Scene: CreateScene, Chip: CreateChip },
  Grow: { Scene: GrowScene, Chip: GrowChip },
} as const;

export type SceneName = keyof typeof scenes;
