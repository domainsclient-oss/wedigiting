"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Heart, Play } from "lucide-react";
import { useCalm } from "@/components/motion/use-calm";
import { useStageScale } from "@/components/motion/use-stage-scale";
import { LogoMark } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const W = 520;
const H = 650;
const SIDE = 290;
const GAP = 46;
/** How far the active sheet rises above the top of the stack. */
const LIFT = 120;
const STEP = 3000;

/* ---------------------------------------------------------------
   Layer artwork, one per capability (bottom to top)
---------------------------------------------------------------- */

type ArtProps = { calm?: boolean };

function StrategyArt() {
  return (
    <div className="relative size-full">
      <div className="absolute inset-0 bg-[linear-gradient(rgb(239_238_234/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(239_238_234/0.07)_1px,transparent_1px)] bg-[size:29px_29px]" />
      <svg viewBox="0 0 290 290" className="absolute inset-0 size-full">
        <path d="M30 250 C 90 240, 80 170, 140 160 S 200 90, 222 70" fill="none" stroke="rgb(255 90 31 / 0.8)" strokeWidth="2" strokeDasharray="5 6" />
        {[30, 20, 10].map((r, i) => (
          <circle key={r} cx="222" cy="70" r={r} fill="none" stroke="#ff5a1f" strokeOpacity={0.35 + i * 0.25} strokeWidth="1.5" />
        ))}
        <circle cx="222" cy="70" r="4" fill="#ff5a1f" />
        <circle cx="30" cy="250" r="5" fill="#efeeea" />
      </svg>
      <span className="absolute bottom-5 left-12 bg-paper/10 px-2 py-1 text-[10px] font-medium tracking-[0.16em] text-paper/70 uppercase">
        Plan
      </span>
      <span className="absolute top-[106px] right-6 bg-ember px-2 py-1 text-[10px] font-semibold tracking-[0.16em] text-char uppercase">
        Goal
      </span>
    </div>
  );
}

function BrandArt() {
  return (
    <div className="flex size-full flex-col justify-between p-6">
      <div className="flex items-start justify-between">
        <LogoMark className="size-16" />
        <span className="hero-type text-[64px] text-paper/90">Aa</span>
      </div>
      <div className="space-y-2">
        <span className="block h-2.5 w-[70%] bg-paper/60" />
        <span className="block h-2 w-[45%] bg-paper/25" />
      </div>
      <div className="flex gap-2">
        {["#ff5a1f", "#ff7a45", "#efeeea", "#a7a198", "#2a2724"].map((c) => (
          <span key={c} className="h-9 flex-1 border border-paper/10" style={{ background: c }} />
        ))}
      </div>
    </div>
  );
}

function WebArt() {
  return (
    <div className="flex size-full gap-4 p-5">
      <div className="flex flex-1 flex-col border border-paper/15 bg-char/60">
        <div className="flex items-center gap-1 border-b border-paper/10 px-2.5 py-2">
          {[0, 1, 2].map((d) => (
            <span key={d} className="size-1.5 rounded-full bg-paper/30" />
          ))}
        </div>
        <div className="flex-1 space-y-2 p-3">
          <span className="block h-3 w-[85%] bg-paper/70" />
          <span className="block h-3 w-[60%] bg-ember" />
          <span className="block h-1.5 w-[75%] bg-paper/20" />
          <span className="mt-2 block h-5 w-16 bg-ember" />
          <div className="grid grid-cols-3 gap-1.5 pt-3">
            {[0, 1, 2].map((c) => (
              <span key={c} className="h-10 border border-paper/10 bg-paper/5" />
            ))}
          </div>
        </div>
      </div>
      <div className="flex w-[70px] flex-col self-end rounded-[12px] border border-paper/20 bg-char/70 p-1.5">
        <span className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-paper/25" />
        <span className="h-16 bg-[radial-gradient(circle_at_30%_30%,#ff8a55,#ff5a1f_50%,#7a2408)]" />
        <span className="mt-2 block h-1.5 w-[80%] bg-paper/40" />
        <span className="mt-1 block h-1.5 w-[55%] bg-paper/20" />
        <span className="mt-3 mb-1 block h-4 bg-ember" />
      </div>
    </div>
  );
}

function VideoArt({ calm = false }: ArtProps) {
  return (
    <div className="flex size-full flex-col gap-3 p-5">
      <div className="relative flex-1 overflow-hidden bg-[linear-gradient(150deg,#2a2724,#0e0d0c)]">
        <div className="absolute -inset-8 bg-[radial-gradient(circle_at_70%_30%,rgb(255_90_31/0.6),transparent_55%)]" />
        <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-char">
          <Play className="ml-1 size-5 fill-current" />
        </span>
        <span className="absolute top-3 left-3 flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.18em] text-paper uppercase">
          <span className="size-1.5 rounded-full bg-ember" /> Rec
        </span>
      </div>
      <div className="flex h-8 items-end gap-[3px]">
        {Array.from({ length: 32 }, (_, i) => (
          <span
            key={i}
            className={cn("flex-1", i < 13 ? "bg-ember" : "bg-paper/25")}
            // Rounded so the server and browser print the same value (no hydration mismatch).
            style={{ height: `${(30 + Math.abs(Math.sin(i * 1.7)) * 70).toFixed(2)}%` }}
          />
        ))}
      </div>
      <div className="relative h-[3px] bg-paper/15">
        <motion.span
          className="absolute inset-y-0 left-0 bg-ember"
          initial={{ width: "40%" }}
          animate={calm ? undefined : { width: ["0%", "100%"] }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </div>
  );
}

function GrowthArt({ calm = false }: ArtProps) {
  return (
    <div className="relative size-full p-5">
      <div className="flex items-start justify-between">
        <span>
          <span className="block text-[10px] font-medium tracking-[0.18em] text-paper/50 uppercase">Growth</span>
          <span className="hero-type mt-1 flex items-center gap-1 text-[40px] text-paper">
            <ArrowUpRight className="size-8 text-ember" strokeWidth={2.5} />
            Up
          </span>
        </span>
        <span className="flex items-center gap-1 bg-ember/15 px-2 py-1 text-[10px] font-semibold text-ember">
          <Heart className="size-3 fill-current" /> Loved
        </span>
      </div>
      <svg viewBox="0 0 250 150" className="absolute inset-x-5 bottom-5 h-[150px] w-[250px]">
        <defs>
          <linearGradient id="bs-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff5a1f" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ff5a1f" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 70, 110].map((y) => (
          <line key={y} x1="0" x2="250" y1={y} y2={y} stroke="rgb(239 238 234 / 0.08)" />
        ))}
        <path d="M0 140 L40 120 L80 126 L120 92 L160 80 L200 44 L250 12 L250 150 L0 150 Z" fill="url(#bs-area)" />
        <motion.path
          d="M0 140 L40 120 L80 126 L120 92 L160 80 L200 44 L250 12"
          fill="none"
          stroke="#ff5a1f"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: calm ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease, delay: 1.6, repeat: calm ? 0 : Infinity, repeatDelay: 4 }}
        />
        <circle cx="250" cy="12" r="5" fill="#ff5a1f" />
      </svg>
    </div>
  );
}

const layers: { label: string; Art: React.ComponentType<ArtProps> }[] = [
  { label: "Strategy", Art: StrategyArt },
  { label: "Branding", Art: BrandArt },
  { label: "Web & apps", Art: WebArt },
  { label: "Video", Art: VideoArt },
  { label: "Growth", Art: GrowthArt },
];

/* ---------------------------------------------------------------
   One sheet of the stack
---------------------------------------------------------------- */
function Layer({
  index,
  spread,
  active,
  calm,
}: {
  index: number;
  spread: MotionValue<number>;
  active: boolean;
  calm: boolean;
}) {
  const { label, Art } = layers[index];
  const z = useTransform(spread, (s) => (index - (layers.length - 1) / 2) * GAP * s);

  return (
    <motion.div
      style={{ z, width: SIDE, height: SIDE, marginLeft: -SIDE / 2, marginTop: -SIDE / 2 }}
      className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
    >
      <motion.div
        initial={calm ? false : { opacity: 0, z: -260 }}
        // The active sheet rises clear of the whole stack so nothing covers it.
        animate={{ opacity: 1, z: active ? (layers.length - 1 - index) * GAP * 1.25 + LIFT : 0 }}
        transition={{
          opacity: { duration: 0.8, delay: 0.35 + index * 0.14 },
          z: { duration: 1.2, ease },
        }}
        className={cn(
          "relative size-full border bg-[linear-gradient(145deg,rgb(42_39_36/0.96),rgb(20_19_17/0.97))] transition-[border-color,box-shadow] duration-700",
          active
            ? "border-ember/80 shadow-[0_0_0_1px_rgb(255_90_31/0.35),0_40px_90px_-20px_rgb(255_90_31/0.45)]"
            : "border-paper/12 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)]",
        )}
      >
        <div className={cn("size-full transition-opacity duration-700", active ? "opacity-100" : "opacity-45")}>
          <Art calm={calm} />
        </div>
        {/* Index tab on the sheet's edge: shown on the raised sheet only */}
        <span
          className={cn(
            "absolute -top-7 left-0 flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-ember uppercase transition-opacity duration-500",
            active ? "opacity-100" : "opacity-0",
          )}
        >
          <span className="tabular-nums">0{index + 1}</span>
          <span className="h-px w-6 bg-ember" />
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}

/** The sheets' names, bottom to top. */
export const stackLabels = layers.map((l) => l.label);

/**
 * Which sheet is raised. It steps through the stack on its own; `pick`
 * raises one at once and the cycle carries on from there.
 */
export function useStackCycle() {
  const [active, setActive] = useState(-1);
  const [picked, setPicked] = useState(0);

  useEffect(() => {
    let id: number | undefined;
    const start = window.setTimeout(
      () => {
        if (picked === 0) setActive(0);
        id = window.setInterval(() => setActive((a) => (a + 1) % layers.length), STEP);
      },
      picked === 0 ? 1800 : 0,
    );
    return () => {
      window.clearTimeout(start);
      if (id) window.clearInterval(id);
    };
  }, [picked]);

  const pick = (i: number) => {
    setActive(i);
    setPicked((p) => p + 1);
  };

  return { active, pick };
}

/**
 * Home hero artwork: the five things we do, built up as an exploded stack.
 * Sheets fly in from below, the stack breathes open and closed, and the
 * raised sheet climbs from strategy to growth (see `useStackCycle`).
 */
export function BrandStack({ active }: { active: number }) {
  const calm = useCalm();
  const { ref, scale } = useStageScale(W, H);
  const spread = useMotionValue(calm ? 1 : 0.2);

  useEffect(() => {
    if (calm) {
      spread.set(1);
      return;
    }
    let loop: ReturnType<typeof animate> | undefined;
    const entry = animate(spread, 1, { duration: 1.8, ease, delay: 0.4 });
    entry.then(() => {
      loop = animate(spread, [1, 1.22, 1], { duration: 7, repeat: Infinity, ease: "easeInOut" });
    });
    return () => {
      entry.stop();
      loop?.stop();
    };
  }, [calm, spread]);

  return (
    <div ref={ref} className="absolute inset-0">
      <div
        className="absolute top-1/2 left-1/2 origin-center [perspective:1800px]"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {/* Ground glow */}
        <div className="absolute bottom-[8%] left-1/2 h-24 w-[80%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(255_90_31/0.35),transparent)] blur-md" />

        <div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{ transform: "translateY(60px) rotateX(56deg) rotateZ(-40deg)" }}
        >
          {layers.map((_, i) => (
            <Layer key={i} index={i} spread={spread} active={i === active} calm={calm} />
          ))}
        </div>
      </div>
    </div>
  );
}
