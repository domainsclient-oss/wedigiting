"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Layers the design tool "selects" on the photograph, in frame percentages,
 * matched to what the 3/4 crop of the table shows.
 */
const layers = [
  { name: "Colour palette", x: 30, y: 29, w: 40, h: 25, size: "1200 × 760", swatch: 0 },
  { name: "Wireframes", x: 2, y: 52, w: 22, h: 17, size: "640 × 480", swatch: 1 },
  { name: "Mind map", x: 18, y: 67, w: 37, h: 30, size: "1080 × 920", swatch: 2 },
  { name: "Data story", x: 58, y: 49, w: 36, h: 25, size: "980 × 700", swatch: 3 },
];

const palette = [
  { hex: "#FF5A1F", name: "Ember" },
  { hex: "#0E0D0C", name: "Charcoal" },
  { hex: "#EFEEEA", name: "Paper" },
  { hex: "#3FB8AF", name: "Teal" },
];

const stagesOf = ["Sketch", "Shape", "Refine", "Deliver"];

/** One shared clock for every part of the scene. */
export function useDesignPhase(run: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setI((p) => (p + 1) % layers.length), 2400);
    return () => window.clearInterval(id);
  }, [run]);
  return i;
}

/* ------------------------------------------------------------------
   Inside the frame
------------------------------------------------------------------- */

function Cursor({
  label,
  color,
  path,
  duration,
  run,
}: {
  label: string;
  color: string;
  path: { left: string[]; top: string[] };
  duration: number;
  run: boolean;
}) {
  return (
    <motion.div
      className="absolute z-20"
      initial={{ left: path.left[0], top: path.top[0] }}
      animate={run ? path : { left: path.left[0], top: path.top[0] }}
      transition={run ? { duration, repeat: Infinity, ease: "easeInOut" } : { duration: 0.6 }}
    >
      <svg viewBox="0 0 16 16" className="size-4 drop-shadow-[0_2px_3px_rgb(0_0_0/0.35)]" aria-hidden>
        <path d="M1 1 L1 13.5 L4.6 10.2 L7 15 L9.1 14 L6.8 9.3 L11.8 9.3 Z" fill={color} stroke="#fff" strokeWidth="1" />
      </svg>
      <span
        className="absolute top-3.5 left-3 rounded-full px-2 py-0.5 text-[0.625rem] font-semibold whitespace-nowrap text-paper shadow-sm"
        style={{ backgroundColor: color }}
      >
        {label}
      </span>
    </motion.div>
  );
}

export function DesignOverlay({ phase, run }: { phase: number; run: boolean }) {
  const l = layers[phase];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* Soft vignette so the overlay reads on a busy photograph */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgb(14_13_12/0.35))]" />

      {/* Dim everything outside the selected layer */}
      <motion.div
        className="absolute inset-0 bg-char/25"
        initial={false}
        animate={{
          clipPath: `polygon(0% 0%, 0% 100%, ${l.x}% 100%, ${l.x}% ${l.y}%, ${l.x + l.w}% ${l.y}%, ${l.x + l.w}% ${l.y + l.h}%, ${l.x}% ${l.y + l.h}%, ${l.x}% 100%, 100% 100%, 100% 0%)`,
        }}
        transition={{ duration: 0.9, ease }}
      />

      {/* Selection box */}
      <motion.div
        className="absolute border-[1.5px] border-ember"
        initial={false}
        animate={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%` }}
        transition={{ duration: 0.9, ease }}
      >
        {/* Handles */}
        {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1", "-top-1 left-1/2 -translate-x-1/2", "-bottom-1 left-1/2 -translate-x-1/2"].map(
          (pos) => (
            <span key={pos} className={cn("absolute size-2 border-[1.5px] border-ember bg-paper", pos)} />
          ),
        )}

        {/* Layer name, above the box like a design tool */}
        <div className="absolute -top-6 left-0 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={l.name}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.45, ease }}
              className="block bg-ember px-1.5 py-0.5 text-[0.625rem] font-semibold whitespace-nowrap text-char"
            >
              {l.name}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Dimensions, below */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={l.size}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease, delay: 0.25 }}
              className="block rounded-sm bg-char/85 px-1.5 py-0.5 font-mono text-[0.5625rem] whitespace-nowrap text-paper"
            >
              {l.size}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* A pulse each time a new layer is selected */}
        {run && (
          <motion.span
            key={phase}
            className="absolute inset-0 border-2 border-ember"
            initial={{ opacity: 0.9, scale: 1 }}
            animate={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.6 }}
          />
        )}
      </motion.div>

      {/* Teammates at work */}
      <Cursor
        label="Art direction"
        color="#ff5a1f"
        run={run}
        duration={9}
        path={{ left: ["70%", "52%", "40%", "62%", "70%"], top: ["20%", "38%", "80%", "62%", "20%"] }}
      />
      <Cursor
        label="UX"
        color="#2f6fed"
        run={run}
        duration={11}
        path={{ left: ["12%", "30%", "78%", "46%", "12%"], top: ["78%", "56%", "58%", "26%", "78%"] }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------
   Floating cards, half outside the frame
------------------------------------------------------------------- */

export function DesignCards({ phase, run }: { phase: number; run: boolean }) {
  const picked = palette[layers[phase].swatch];
  return (
    <>
      {/* Palette card: the swatch in use lifts out of the row */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: 24, rotate: -4 }}
        whileInView={{ opacity: 1, y: 0, rotate: -3 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1, ease, delay: 0.8 }}
        className="absolute bottom-16 left-3 z-30 md:-left-6 lg:-left-10"
      >
        <motion.div
          animate={run ? { y: [0, -6, 0] } : { y: 0 }}
          transition={{ duration: 5.5, repeat: run ? Infinity : 0, ease: "easeInOut" }}
          className="bg-char p-3 text-paper shadow-[0_24px_50px_-14px_rgb(14_13_12/0.6)] ring-1 ring-paper/10"
        >
          <div className="flex gap-1.5">
            {palette.map((c, k) => {
              const on = c.hex === picked.hex;
              return (
                <motion.span
                  key={c.hex}
                  className="block size-7 ring-1 ring-paper/15"
                  style={{ backgroundColor: c.hex }}
                  animate={{ y: on ? -6 : 0, scale: on ? 1.08 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: k * 0.02 }}
                />
              );
            })}
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-4 text-[0.625rem] tracking-[0.14em] uppercase">
            <span className="text-paper/60">{picked.name}</span>
            <span className="relative flex h-3.5 overflow-hidden font-mono tracking-normal">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={picked.hex}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.4, ease }}
                  className="block text-ember"
                >
                  {picked.hex}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Process stepper */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1, ease, delay: 1 }}
        className="absolute -top-5 right-3 z-30 md:-right-6 lg:-right-10"
      >
        <motion.div
          animate={run ? { y: [0, 5, 0] } : { y: 0 }}
          transition={{ duration: 6, repeat: run ? Infinity : 0, ease: "easeInOut" }}
          className="w-44 bg-paper/90 p-3 text-char shadow-[0_24px_50px_-16px_rgb(14_13_12/0.45)] ring-1 ring-char/10 backdrop-blur-md"
        >
          <div className="flex items-center justify-between text-[0.625rem] font-medium tracking-[0.16em] uppercase">
            <span className="flex items-center gap-1.5 text-char/60">
              <span className="relative flex size-1.5">
                {run && <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-70" />}
                <span className="relative size-1.5 rounded-full bg-ember" />
              </span>
              Process
            </span>
            <span className="relative flex h-3.5 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={phase}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.4, ease }}
                  className="block text-ember-ink"
                >
                  {stagesOf[phase]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-1">
            {stagesOf.map((s, k) => (
              <span key={s} className="relative h-1 overflow-hidden bg-char/10">
                <motion.span
                  key={k === phase ? `on-${phase}` : `off-${k}`}
                  className="absolute inset-0 origin-left bg-ember"
                  initial={k === phase && run ? { scaleX: 0 } : false}
                  animate={{ scaleX: k <= phase ? 1 : 0 }}
                  transition={{ duration: k === phase && run ? 2.2 : 0.4, ease: k === phase ? "linear" : ease }}
                />
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
