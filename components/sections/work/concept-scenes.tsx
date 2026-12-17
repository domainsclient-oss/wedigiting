"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, ShoppingBag } from "lucide-react";
import { useCalm } from "@/components/motion/use-calm";
import { useStageScale } from "@/components/motion/use-stage-scale";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const W = 480;
const H = 360;

/** A tick counter that advances every `ms` while `run` is true. */
function useTicks(ms: number, run: boolean) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setT((p) => p + 1), ms);
    return () => window.clearInterval(id);
  }, [ms, run]);
  return t;
}

/** Steps through 0..count-1 every `ms` while `run` is true; holds at `rest` otherwise. */
function useStep(count: number, ms: number, run: boolean, rest = count - 1) {
  const t = useTicks(ms, run);
  return run ? t % count : rest;
}

const Label = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn("text-[10px] font-medium tracking-[0.2em] text-paper/55 uppercase", className)}>{children}</span>
);

const Bar = ({ w, className }: { w: number | string; className?: string }) => (
  <span className={cn("block h-[6px] rounded-full bg-paper/15", className)} style={{ width: w }} />
);

/* ------------------------------------------------------------------
   01 Identity: one mark morphs through its applications
------------------------------------------------------------------- */

const MARK = "M5 9 L12.5 31 L20 15 L27.5 31 L35 9";

const APPS = [
  { label: "Favicon", w: 76, h: 76, r: 16, mark: 40, bg: "#2a2724", ink: "#ff5a1f" },
  { label: "Profile avatar", w: 150, h: 150, r: 75, mark: 72, bg: "#ff5a1f", ink: "#0e0d0c" },
  { label: "Business card", w: 280, h: 160, r: 4, mark: 48, bg: "#efeeea", ink: "#ff5a1f" },
  { label: "Billboard", w: 404, h: 176, r: 0, mark: 64, bg: "#1c1a18", ink: "#ff5a1f" },
];

function IdentityScene({ run }: { run: boolean }) {
  const i = useStep(APPS.length, 2300, run, 3);
  const a = APPS[i];
  return (
    <>
      <div className="absolute inset-x-7 top-6 flex items-center justify-between">
        <Label>Brand system</Label>
        <div className="flex items-center gap-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={a.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease }}
              className="text-[11px] font-medium text-paper/80"
            >
              {a.label}
            </motion.span>
          </AnimatePresence>
          <span className="flex gap-1">
            {APPS.map((_, k) => (
              <span key={k} className={cn("h-[3px] w-3 transition-colors duration-500", k === i ? "bg-ember" : "bg-paper/20")} />
            ))}
          </span>
        </div>
      </div>

      <motion.div
        className="absolute top-[166px] left-1/2 flex items-center justify-center gap-5 overflow-hidden shadow-[0_30px_60px_-24px_rgb(0_0_0/0.9)] ring-1 ring-paper/10"
        initial={false}
        animate={{ width: a.w, height: a.h, borderRadius: a.r, backgroundColor: a.bg }}
        style={{ x: "-50%", y: "-50%" }}
        transition={{ duration: 0.9, ease }}
      >
        <motion.svg
          layout
          viewBox="0 0 40 40"
          initial={false}
          animate={{ width: a.mark, height: a.mark }}
          transition={{ duration: 0.9, ease }}
          className="shrink-0"
        >
          <motion.path
            d={MARK}
            fill="none"
            strokeWidth={4.5}
            strokeLinecap="square"
            initial={false}
            animate={{ stroke: a.ink }}
            transition={{ duration: 0.6 }}
          />
        </motion.svg>
        <AnimatePresence initial={false}>
          {i === 2 && (
            <motion.div
              key="card"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.35 }}
              className="grid gap-2"
            >
              <span className="text-[13px] font-semibold tracking-[-0.01em] text-char">Your Name</span>
              <span className="block h-[5px] w-24 rounded-full bg-char/20" />
              <span className="block h-[5px] w-16 rounded-full bg-char/20" />
            </motion.div>
          )}
          {i === 3 && (
            <motion.p
              key="board"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.35 }}
              className="hero-type text-[44px] leading-[0.9] whitespace-nowrap text-paper"
            >
              Grow
              <br />
              <span className="text-ember">online.</span>
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="absolute inset-x-7 bottom-6 flex items-end justify-between border-t border-paper/10 pt-4">
        <div className="flex gap-2">
          {[
            ["#ff5a1f", "Ember"],
            ["#0e0d0c", "Char"],
            ["#efeeea", "Paper"],
            ["#a7a198", "Stone"],
          ].map(([c, n]) => (
            <span key={n} className="grid gap-1.5">
              <span className="block size-7 ring-1 ring-paper/15" style={{ background: c }} />
              <span className="text-[8px] tracking-[0.16em] text-paper/45 uppercase">{n}</span>
            </span>
          ))}
        </div>
        <span className="text-[22px] leading-none font-semibold tracking-[-0.02em] text-paper/80">
          Aa<span className="ml-2 text-[10px] font-medium tracking-[0.2em] text-paper/40 uppercase">Type</span>
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------
   02 Commerce: a storefront order lands in the owner dashboard
------------------------------------------------------------------- */

function CommerceScene({ run }: { run: boolean }) {
  const t = useTicks(1000, run);
  const phase = run ? t % 5 : 4;
  const round = Math.floor(t / 5);
  const pressed = phase === 1;
  const landed = phase >= 3;

  return (
    <>
      {/* Storefront */}
      <div className="absolute top-[42px] left-[34px] w-[176px] bg-char-2 p-3 ring-1 ring-paper/12">
        <Label>Store</Label>
        <div className="relative mt-3 grid h-[112px] place-items-center overflow-hidden bg-[radial-gradient(80%_80%_at_30%_20%,#ff7a45,#c2380a_55%,#2a2724)]">
          <ShoppingBag className="size-9 text-paper/90" strokeWidth={1.5} />
        </div>
        <Bar w={120} className="mt-3 bg-paper/30" />
        <Bar w={72} className="mt-2" />
        <motion.div
          animate={{ scale: pressed ? 0.94 : 1, backgroundColor: pressed || landed ? "#ff5a1f" : "rgba(239,238,234,0.08)" }}
          transition={{ duration: 0.3, ease }}
          className="mt-4 grid h-8 place-items-center text-[11px] font-semibold text-paper"
        >
          {landed ? "Added ✓" : "Add to cart"}
        </motion.div>
      </div>

      {/* The order travels */}
      <AnimatePresence>
        {phase === 2 && (
          <motion.span
            key={`fly-${round}`}
            initial={{ left: 120, top: 272, opacity: 0, scale: 0.6 }}
            animate={{ left: [120, 230, 300], top: [272, 150, 128], opacity: [0, 1, 1], scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }}
            className="absolute size-3 -translate-1/2 rounded-full bg-ember shadow-[0_0_18px_4px_rgb(255_90_31/0.6)]"
          />
        )}
      </AnimatePresence>

      {/* Dashboard */}
      <div className="absolute top-[42px] right-[34px] w-[214px] bg-char/90 p-4 ring-1 ring-paper/15">
        <div className="flex items-center justify-between">
          <Label>Dashboard</Label>
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-70 motion-reduce:hidden" />
            <span className="relative size-1.5 rounded-full bg-ember" />
          </span>
        </div>
        <div className="mt-4 flex h-[64px] items-end gap-[6px] border-b border-paper/10 pb-px">
          {[34, 46, 30, 52, 44, 58].map((h, k) => (
            <span key={k} className="flex-1 bg-paper/15" style={{ height: h }} />
          ))}
          <motion.span
            className="flex-1 bg-ember"
            initial={false}
            animate={{ height: landed ? 62 : 8 }}
            transition={{ duration: 0.7, ease }}
          />
        </div>
        <Label className="mt-4 block text-[9px]">Orders</Label>
        <div className="mt-2 grid gap-1.5">
          <AnimatePresence initial={false}>
            {landed && (
              <motion.div
                key={`row-${round}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 30 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease }}
                className="flex items-center justify-between overflow-hidden bg-ember/15 px-2.5 ring-1 ring-ember/40"
              >
                <span className="text-[10px] font-semibold text-paper">New order</span>
                <span className="text-[9px] text-ember-2">Just now</span>
              </motion.div>
            )}
          </AnimatePresence>
          {["Paid", "Packed", "Shipped"].map((s) => (
            <div key={s} className="flex h-[30px] items-center justify-between bg-paper/[0.04] px-2.5">
              <Bar w={58} />
              <span className="text-[9px] text-paper/50">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------
   03 Social launch: the week's posts drop into the calendar
------------------------------------------------------------------- */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const POSTS = ["Teaser", "Poll", "Reel", "Promo", "Launch", "Story", "Recap"];

function SocialScene({ run }: { run: boolean }) {
  const phase = useStep(11, 600, run, 10);
  const shown = Math.min(phase, 7);
  return (
    <>
      <div className="absolute inset-x-[33px] top-6 flex items-center justify-between">
        <Label>Launch week</Label>
        <span className="text-[10px] text-paper/50 tabular-nums">{shown} / 7 scheduled</span>
      </div>

      <div className="absolute top-[64px] left-[33px] grid grid-cols-7 gap-[6px]">
        {DAYS.map((d, k) => {
          const launch = k === 4;
          return (
            <div key={d} className="w-[54px]">
              <span className={cn("block text-center text-[9px] tracking-[0.14em] uppercase", launch ? "text-ember" : "text-paper/45")}>
                {d}
              </span>
              <div className="relative mt-2 h-[150px] bg-paper/[0.03] ring-1 ring-paper/10">
                <AnimatePresence>
                  {k < shown && (
                    <motion.div
                      key={d}
                      initial={{ opacity: 0, y: -18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="absolute inset-x-1 top-1"
                    >
                      <div
                        className={cn(
                          "h-[78px]",
                          launch
                            ? "bg-[radial-gradient(90%_90%_at_30%_20%,#ff7a45,#e8480f)] shadow-[0_0_30px_-6px_rgb(255_90_31/0.7)]"
                            : "bg-[linear-gradient(160deg,#3a3632,#1c1a18)]",
                        )}
                      />
                      <span className={cn("mt-1.5 block truncate text-[8.5px] font-medium", launch ? "text-ember-2" : "text-paper/70")}>
                        {POSTS[k]}
                      </span>
                      <Bar w="80%" className="mt-1.5 h-[4px] bg-paper/10" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-[33px] bottom-6 flex items-center gap-2 border-t border-paper/10 pt-4">
        {["Reels", "Stories", "Carousels", "Templates"].map((c) => (
          <span key={c} className="rounded-full px-2.5 py-1 text-[9px] text-paper/60 ring-1 ring-paper/15">
            {c}
          </span>
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------
   04 Motion identity: kinetic type over flowing light, on a timeline
------------------------------------------------------------------- */

/** Rounded so the server and the browser print identical paths (no hydration mismatch). */
function wave(amp: number, phase: number) {
  const y = (x: number) => (150 + Math.sin(phase + (x / 240) * Math.PI * 2) * amp).toFixed(2);
  let d = `M -240 ${y(-240)}`;
  for (let x = -230; x <= 960; x += 10) d += ` L ${x} ${y(x)}`;
  return d;
}

const WAVES = [
  { d: wave(34, 0), stroke: "rgb(255 90 31 / 0.55)", dur: 6 },
  { d: wave(22, 1.4), stroke: "rgb(239 238 234 / 0.16)", dur: 9 },
  { d: wave(46, 2.6), stroke: "rgb(255 122 69 / 0.28)", dur: 12 },
];

function MotionScene({ run }: { run: boolean }) {
  const cycle = useTicks(2800, run);

  return (
    <>
      <Label className="absolute top-6 left-7">Logo motion</Label>
      <svg className="absolute inset-x-0 top-[20px] h-[300px] w-full overflow-visible" viewBox="0 0 480 300" aria-hidden>
        {WAVES.map((w, k) => (
          <motion.path
            key={k}
            d={w.d}
            fill="none"
            stroke={w.stroke}
            strokeWidth={k === 0 ? 2 : 1.25}
            animate={run ? { x: [0, -240] } : { x: 0 }}
            transition={run ? { duration: w.dur, ease: "linear", repeat: Infinity } : { duration: 0 }}
          />
        ))}
      </svg>

      <div className="absolute inset-x-0 top-[118px] flex justify-center [perspective:600px]">
        {"FLOW".split("").map((ch, k) => (
          <motion.span
            key={`${ch}-${k}-${cycle}`}
            initial={run ? { y: 70, opacity: 0, rotateX: -80 } : false}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.9, ease, delay: k * 0.08 }}
            className={cn("hero-type inline-block text-[96px] leading-none", k === 3 ? "text-ember" : "text-paper")}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      {/* Timeline */}
      <div className="absolute inset-x-7 bottom-6">
        <div className="flex items-center justify-between">
          <Label className="text-[9px]">Timeline</Label>
          <span className="text-[9px] text-paper/40">Reel · Story · Launch</span>
        </div>
        <div className="relative mt-3 h-[34px]">
          <div className="absolute inset-x-0 top-0 flex h-[14px] gap-[3px]">
            <span className="w-[30%] bg-ember/80" />
            <span className="w-[42%] bg-paper/20" />
            <span className="flex-1 bg-paper/10" />
          </div>
          <div className="absolute inset-x-0 top-[20px] flex h-[8px] gap-[3px]">
            <span className="w-[18%] bg-paper/10" />
            <span className="w-[50%] bg-ember-ink/70" />
            <span className="flex-1 bg-paper/10" />
          </div>
          {[12, 36, 64, 88].map((p) => (
            <span key={p} className="absolute -bottom-1 size-[7px] rotate-45 bg-paper/50" style={{ left: `${p}%` }} />
          ))}
          <motion.span
            className="absolute -top-1.5 -bottom-2 w-px bg-ember shadow-[0_0_8px_rgb(255_90_31)]"
            initial={false}
            animate={run ? { left: ["0%", "100%"] } : { left: "62%" }}
            transition={run ? { duration: 5.6, ease: "linear", repeat: Infinity } : { duration: 0 }}
          />
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------
   05 Mobile: a calm, editorial screen with one clear action
------------------------------------------------------------------- */

function MobileScene({ run }: { run: boolean }) {
  return (
    <>
      <div className="absolute top-[12px] left-1/2 h-[336px] w-[176px] -translate-x-1/2 overflow-hidden rounded-[30px] bg-char-2 p-[6px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.95)] ring-1 ring-paper/20">
        <div className="relative h-full overflow-hidden rounded-[24px] bg-paper">
          <span className="absolute top-2 left-1/2 z-10 h-[14px] w-[54px] -translate-x-1/2 rounded-full bg-char" />
          <motion.div
            className="px-3.5 pt-8"
            animate={run ? { y: [0, 0, -150, -150, 0] } : { y: 0 }}
            transition={run ? { duration: 8, ease, times: [0, 0.15, 0.45, 0.8, 1], repeat: Infinity } : { duration: 0 }}
          >
            <span className="text-[8px] font-semibold tracking-[0.2em] text-ember-ink uppercase">Journal</span>
            <p className="hero-type mt-2 text-[22px] leading-[0.92] text-char">
              Less noise,
              <br />
              more story.
            </p>
            <div className="mt-3 h-[96px] bg-[radial-gradient(90%_90%_at_70%_20%,#ff7a45,#c2380a_60%,#1c1a18)]" />
            <div className="mt-3 grid gap-1.5">
              {[130, 140, 110, 136, 90].map((w, k) => (
                <span key={k} className="block h-[5px] rounded-full bg-char/15" style={{ width: w }} />
              ))}
            </div>
            <div className="mt-4 h-[70px] bg-[linear-gradient(160deg,#a7a198,#5c5750)]" />
            <div className="mt-3 grid gap-1.5">
              {[136, 120, 140, 100].map((w, k) => (
                <span key={k} className="block h-[5px] rounded-full bg-char/15" style={{ width: w }} />
              ))}
            </div>
          </motion.div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-paper via-paper/95 to-transparent px-3.5 pt-6 pb-3.5">
            <motion.div
              animate={run ? { scale: [1, 1, 0.95, 1] } : { scale: 1 }}
              transition={run ? { duration: 2.4, times: [0, 0.7, 0.8, 1], repeat: Infinity } : { duration: 0 }}
              className="grid h-9 place-items-center bg-ember text-[11px] font-semibold text-char"
            >
              Read the story
            </motion.div>
          </div>
        </div>
      </div>

      {/* Annotations */}
      <div className="absolute top-[86px] left-[22px] flex items-center gap-2">
        <span className="bg-char/90 px-2 py-1 text-[9px] font-medium tracking-[0.14em] text-paper/80 uppercase ring-1 ring-paper/15">
          Content first
        </span>
        <span className="h-px w-[52px] bg-paper/30" />
      </div>
      <div className="absolute top-[300px] right-[22px] flex items-center gap-2">
        <span className="h-px w-[44px] bg-ember/70" />
        <span className="bg-char/90 px-2 py-1 text-[9px] font-medium tracking-[0.14em] text-ember-2 uppercase ring-1 ring-ember/40">
          One clear action
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------
   06 Growth report: the data becomes a one-page story
------------------------------------------------------------------- */

const LINE = "M0 82 C 30 78, 46 60, 74 64 S 122 46, 148 50 S 196 22, 222 26 S 252 10, 264 8";
const ROWS = ["What moved", "Why it moved", "What happens next"];

function GrowthScene({ run }: { run: boolean }) {
  const phase = useStep(6, 1100, run, 5);
  return (
    <div className="field-paper absolute top-[16px] left-1/2 h-[328px] w-[312px] -translate-x-1/2 p-5 text-char shadow-[0_40px_80px_-30px_rgb(0_0_0/0.95)]">
      <div className="flex items-center justify-between border-b border-char/15 pb-3">
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">Monthly story</span>
        <span className="text-[9px] text-char/50">Page 1 of 1</span>
      </div>

      <svg viewBox="0 0 264 96" className="mt-4 h-[96px] w-full overflow-visible" aria-hidden>
        {[24, 48, 72].map((y) => (
          <line key={y} x1="0" x2="264" y1={y} y2={y} stroke="rgb(14 13 12 / 0.08)" />
        ))}
        <motion.path
          d={`${LINE} L 264 96 L 0 96 Z`}
          fill="rgb(255 90 31 / 0.12)"
          initial={false}
          animate={{ opacity: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 0.6, delay: phase >= 1 ? 0.6 : 0 }}
        />
        <motion.path
          d={LINE}
          fill="none"
          stroke="#e8480f"
          strokeWidth={2.25}
          initial={false}
          animate={{ pathLength: phase >= 1 ? 1 : 0 }}
          transition={{ duration: phase >= 1 ? 1 : 0.3, ease }}
        />
        <motion.circle
          cx="264"
          cy="8"
          r="4"
          fill="#ff5a1f"
          initial={false}
          animate={{ scale: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 0.4, delay: phase >= 1 ? 0.9 : 0 }}
        />
      </svg>

      <ul className="mt-5 grid gap-2.5">
        {ROWS.map((r, k) => {
          const on = phase >= k + 2;
          return (
            <li key={r} className="flex items-center gap-3 border-b border-char/10 pb-2.5 last:border-0">
              <motion.span
                initial={false}
                animate={{ backgroundColor: on ? "#ff5a1f" : "rgba(14,13,12,0.08)", scale: on ? 1 : 0.85 }}
                transition={{ duration: 0.4, ease }}
                className="grid size-5 shrink-0 place-items-center"
              >
                <Check className={cn("size-3 transition-opacity duration-300", on ? "opacity-100" : "opacity-0")} strokeWidth={3} />
              </motion.span>
              <span className="w-[110px] text-[11px] font-semibold">{r}</span>
              <motion.span
                initial={false}
                animate={{ width: on ? 92 : 0 }}
                transition={{ duration: 0.6, ease }}
                className="block h-[5px] rounded-full bg-char/15"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------
   Stage
------------------------------------------------------------------- */

const scenes: Record<string, (p: { run: boolean }) => React.ReactNode> = {
  "identity-system-concept": IdentityScene,
  "commerce-dashboard-concept": CommerceScene,
  "social-launch-concept": SocialScene,
  "motion-identity-concept": MotionScene,
  "mobile-app-concept": MobileScene,
  "growth-reporting-concept": GrowthScene,
};

/**
 * A concept acted out live on a drafting-grid stage. The scene is drawn at a
 * fixed size and scaled to its frame; it plays only while on screen.
 */
export function ConceptStage({ slug }: { slug: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const inView = useInView(frame, { amount: 0.4 });
  const run = inView && !calm;
  const { ref, scale } = useStageScale(W, H);
  const Scene = scenes[slug];

  return (
    <div ref={frame} aria-hidden className="relative aspect-[4/3] overflow-hidden bg-char">
      <div className="absolute inset-0 [background-image:linear-gradient(rgb(239_238_234/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(239_238_234/0.05)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(75%_75%_at_50%_50%,#000_40%,transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_55%,rgb(255_90_31/0.10),transparent)] transition-opacity duration-700 group-hover:opacity-0" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_55%,rgb(255_90_31/0.2),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

      <div ref={ref} className="absolute inset-0">
        <div
          className="absolute top-1/2 left-1/2"
          style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          {Scene && <Scene run={run} />}
        </div>
      </div>

      {["top-3 left-3 border-t border-l", "top-3 right-3 border-t border-r", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((c) => (
        <span key={c} className={cn("absolute size-3 border-paper/30 transition-colors duration-500 group-hover:border-ember", c)} />
      ))}
    </div>
  );
}
