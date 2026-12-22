"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { Cctv, Droplets, Network, Wifi, Zap } from "lucide-react";
import { useCalm } from "@/components/motion/use-calm";
import { useStageScale } from "@/components/motion/use-stage-scale";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const CYCLE = 8000;
const W = 800;
const H = 500;

const card =
  "desk-drift absolute border border-paper/12 bg-char/90 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md";

function CardHead({ icon: Icon, title, status }: { icon: typeof Zap; title: string; status: React.ReactNode }) {
  return (
    <div className="flex h-8 items-center gap-2 border-b border-paper/10 px-3">
      <span className="grid size-4 place-items-center bg-ember text-char">
        <Icon className="size-2.5" strokeWidth={2.2} />
      </span>
      <span className="text-[9px] font-medium tracking-[0.18em] text-paper/60 uppercase">{title}</span>
      <span className="ml-auto text-[8px] font-medium tracking-[0.2em] text-ember uppercase">{status}</span>
    </div>
  );
}

/** A number that counts up from `from` to `to` each run. */
function useCount(run: number, calm: boolean, from: number, to: number, duration: number, delay: number) {
  const v = useMotionValue(calm ? to : from);
  useEffect(() => {
    if (calm) {
      v.set(to);
      return;
    }
    v.set(from);
    const c = animate(v, to, { duration, ease: "easeOut", delay });
    return () => c.stop();
  }, [run, calm, v, from, to, duration, delay]);
  return v;
}

/* ---------------------------------------------------------------
   Distribution board (Electrical Contracting)
---------------------------------------------------------------- */
const BREAKERS = 6;

function Board({ run, calm }: { run: number; calm: boolean }) {
  const load = useCount(run, calm, 0, 7.4, 2.6, 0.6 + BREAKERS * 0.22);
  const loadLabel = useTransform(load, (v) => `${v.toFixed(1)} kW`);

  return (
    <div className={cn(card, "top-[38px] left-[22px] w-[300px]")}>
      <CardHead icon={Zap} title="DB-01 · Main panel" status="Live" />
      <div key={run} className="p-4">
        <div className="flex justify-between gap-2 border border-paper/10 bg-char-2 p-3">
          {Array.from({ length: BREAKERS }, (_, i) => {
            const delay = 0.6 + i * 0.22;
            return (
              <div key={i} className="flex flex-col items-center gap-2">
                <motion.span
                  className="size-1.5 rounded-full"
                  initial={{ backgroundColor: calm ? "#ff5a1f" : "rgb(239 238 234 / 0.15)" }}
                  animate={{ backgroundColor: "#ff5a1f" }}
                  transition={{ duration: 0.2, delay: calm ? 0 : delay + 0.15 }}
                />
                <span className="relative h-[64px] w-[30px] border border-paper/15 bg-char">
                  <span className="absolute inset-x-[7px] top-[8px] bottom-[8px] bg-paper/[0.06]" />
                  <motion.span
                    className="absolute inset-x-[7px] top-[8px] h-[22px] bg-paper/80"
                    initial={{ y: calm ? 0 : 26 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.35, ease, delay: calm ? 0 : delay }}
                  />
                </span>
                <span className="text-[8px] text-paper/40 tabular-nums">C{i + 1}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-[8px] font-medium tracking-[0.2em] text-paper/45 uppercase">Connected load</span>
          <motion.span className="text-[13px] font-semibold text-paper tabular-nums">{loadLabel}</motion.span>
        </div>
        <div className="mt-2 h-[4px] bg-paper/10">
          <motion.div
            className="h-full origin-left bg-ember"
            initial={{ scaleX: calm ? 0.74 : 0 }}
            animate={{ scaleX: 0.74 }}
            transition={{ duration: 2.6, ease: "easeOut", delay: calm ? 0 : 0.6 + BREAKERS * 0.22 }}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Water line (Plumbing Contracting)
---------------------------------------------------------------- */
const PIPE = "M 20 30 H 150 V 78 H 232";

function WaterLine({ run, calm }: { run: number; calm: boolean }) {
  const flow = useCount(run, calm, 0, 18, 2.4, 1.2);
  const flowLabel = useTransform(flow, (v) => `${Math.round(v)} L/min`);

  return (
    <div className={cn(card, "top-[322px] left-[40px] w-[330px] [animation-delay:-4s]")}>
      <CardHead icon={Droplets} title="Water supply" status="Flowing" />
      <div key={run} className="flex items-center gap-3 p-3">
        {/* Overhead tank filling */}
        <div className="relative h-[92px] w-[44px] shrink-0 overflow-hidden border border-paper/20 bg-char-2">
          <motion.span
            className="absolute inset-x-0 bottom-0 h-full origin-bottom bg-[linear-gradient(to_top,rgb(255_90_31/0.75),rgb(255_90_31/0.3))]"
            initial={{ scaleY: calm ? 0.8 : 0.25 }}
            animate={{ scaleY: 0.8 }}
            transition={{ duration: 4, ease: "easeOut", delay: calm ? 0 : 1 }}
          />
          {[0.25, 0.5, 0.75].map((t) => (
            <span key={t} style={{ bottom: `${t * 100}%` }} className="absolute right-0 h-px w-2 bg-paper/30" />
          ))}
        </div>

        {/* Pipe run with water moving through it */}
        <svg viewBox="0 0 250 100" className="h-[92px] min-w-0 flex-1 overflow-visible">
          <path d={PIPE} fill="none" stroke="rgb(239 238 234 / 0.14)" strokeWidth="10" strokeLinejoin="round" />
          <motion.path
            d={PIPE}
            fill="none"
            stroke="#ff5a1f"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="8 10"
            initial={{ pathLength: calm ? 1 : 0, strokeDashoffset: 0 }}
            animate={calm ? { pathLength: 1 } : { pathLength: 1, strokeDashoffset: [0, -180] }}
            transition={{
              pathLength: { duration: 1.2, ease, delay: 0.8 },
              strokeDashoffset: { duration: 3, repeat: Infinity, ease: "linear" },
            }}
          />
          {/* Valve on the riser */}
          <g transform="translate(150 54)">
            <circle r="9" fill="#0e0d0c" stroke="rgb(239 238 234 / 0.35)" strokeWidth="1.5" />
            <motion.g
              initial={{ rotate: 0 }}
              animate={calm ? undefined : { rotate: 180 }}
              transition={{ duration: 1, ease, delay: 0.5 }}
            >
              <line x1="-6" y1="0" x2="6" y2="0" stroke="#efeeea" strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="-6" x2="0" y2="6" stroke="#efeeea" strokeWidth="2" strokeLinecap="round" />
            </motion.g>
          </g>
          {/* Tap and falling drops */}
          <path d="M 232 70 h 10 v 18" fill="none" stroke="rgb(239 238 234 / 0.45)" strokeWidth="4" strokeLinecap="round" />
          {!calm &&
            [0, 1, 2].map((d) => (
              <motion.circle
                key={d}
                cx="242"
                r="2"
                fill="#ff5a1f"
                initial={{ cy: 92, opacity: 0 }}
                animate={{ cy: [92, 106], opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: 2 + d * 0.27, ease: "easeIn" }}
              />
            ))}
        </svg>

        <div className="w-[62px] shrink-0 text-right">
          <span className="block text-[8px] font-medium tracking-[0.2em] text-paper/45 uppercase">Flow</span>
          <motion.span className="mt-1 block text-[12px] font-semibold text-paper tabular-nums">{flowLabel}</motion.span>
          <span className="mt-2 block text-[8px] font-medium tracking-[0.2em] text-paper/45 uppercase">Pressure</span>
          <span className="mt-1 block text-[12px] font-semibold text-paper tabular-nums">2.4 bar</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Camera wall (CCTV Surveillance)
---------------------------------------------------------------- */
const feeds = [
  "bg-[linear-gradient(160deg,#2a2724,#141210)]",
  "bg-[linear-gradient(200deg,#2f2219,#121110)]",
  "bg-[linear-gradient(140deg,#24211e,#0e0d0c)]",
  "bg-[linear-gradient(180deg,#2b241f,#151311)]",
];

/** A ticking recorder clock; starts at a fixed time so server and client agree. */
function useClock(calm: boolean) {
  const [s, setS] = useState(21 * 3600 + 4 * 60 + 7);
  useEffect(() => {
    if (calm) return;
    const id = window.setInterval(() => setS((v) => v + 1), 1000);
    return () => window.clearInterval(id);
  }, [calm]);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
}

function CameraWall({ run, calm }: { run: number; calm: boolean }) {
  const clock = useClock(calm);

  return (
    <div className={cn(card, "top-[24px] left-[372px] w-[400px] [animation-delay:-2s]")}>
      <CardHead
        icon={Cctv}
        title="NVR · 4 cameras"
        status={
          <span className="flex items-center gap-1.5">
            <span className="desk-caret size-1.5 rounded-full bg-ember" />
            Rec
          </span>
        }
      />
      <div key={run} className="grid grid-cols-2 gap-1.5 p-2.5">
        {feeds.map((bg, i) => (
          <div key={i} className={cn("relative h-[88px] overflow-hidden", bg)}>
            {/* A building edge and a doorway, so each feed reads as a scene */}
            <span className="absolute bottom-0 left-[14%] h-[62%] w-[36%] border-t border-r border-paper/15 bg-paper/[0.03]" />
            <span className="absolute bottom-0 left-[26%] h-[30%] w-[10%] bg-paper/10" />
            <span className="absolute right-[12%] bottom-0 h-[40%] w-[20%] border-t border-l border-paper/10" />
            {!calm && (
              <motion.span
                className="absolute inset-x-0 h-6 bg-[linear-gradient(to_bottom,transparent,rgb(239_238_234/0.06),transparent)]"
                initial={{ y: -24 }}
                animate={{ y: 100 }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
              />
            )}
            <span className="absolute top-1.5 left-2 text-[8px] font-medium tracking-[0.16em] text-paper/70">
              CAM 0{i + 1}
            </span>
            <span className="absolute right-2 bottom-1.5 text-[8px] text-paper/50 tabular-nums">{clock}</span>

            {/* Motion picked up at the gate */}
            {i === 1 && (
              <motion.div
                className="absolute top-[34%] left-[46%] h-[44%] w-[22%] border border-ember"
                initial={calm ? false : { opacity: 0, scale: 1.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease, delay: 2.4 }}
              >
                <span className="absolute -top-3.5 left-0 bg-ember px-1 text-[7px] font-semibold tracking-wide whitespace-nowrap text-char uppercase">
                  Motion
                </span>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Network rack (Networking & IT Infrastructure)
---------------------------------------------------------------- */
const PORTS = 12;
// Fixed blink rhythms (no randomness, so server and client render the same).
const blink = [0.9, 1.3, 0.7, 1.6, 1.1, 0.8, 1.4, 1, 1.7, 0.75, 1.2, 0.95];
const CABLE = "M 0 20 C 40 20, 50 52, 92 52";

function Rack({ run, calm }: { run: number; calm: boolean }) {
  const rate = useCount(run, calm, 0, 940, 2.8, 1.4);
  const rateLabel = useTransform(rate, (v) => `${Math.round(v)} Mbps`);

  return (
    <div className={cn(card, "top-[270px] left-[412px] w-[360px] [animation-delay:-6s]")}>
      <CardHead icon={Network} title="Rack R1 · Core switch" status="Link up" />
      <div key={run} className="flex items-center gap-3 p-3">
        <div className="flex-1 space-y-1.5">
          {/* Patch panel */}
          <div className="flex items-center gap-[5px] border border-paper/12 bg-char-2 px-2 py-1.5">
            {Array.from({ length: PORTS }, (_, i) => (
              <span key={i} className="h-[9px] flex-1 border border-paper/25 bg-char" />
            ))}
          </div>
          {/* Switch: ports light up in turn, then blink with traffic */}
          <div className="flex items-center gap-[5px] border border-paper/12 bg-char-2 px-2 py-1.5">
            {Array.from({ length: PORTS }, (_, i) => (
              <span key={i} className="flex flex-1 flex-col items-center gap-[3px]">
                <motion.span
                  className="h-[3px] w-full bg-ember"
                  initial={{ opacity: calm ? 1 : 0.1 }}
                  animate={calm ? { opacity: 1 } : { opacity: [0.1, 1, 0.35, 1] }}
                  transition={
                    calm
                      ? undefined
                      : { duration: blink[i], repeat: Infinity, repeatType: "mirror", delay: 0.5 + i * 0.08 }
                  }
                />
                <span className="h-[9px] w-full border border-paper/25 bg-char" />
              </span>
            ))}
          </div>
          {/* Cable manager */}
          <div className="h-[12px] border border-paper/10 bg-[repeating-linear-gradient(90deg,rgb(239_238_234/0.12)_0_2px,transparent_2px_14px)]" />
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-[8px] font-medium tracking-[0.2em] text-paper/45 uppercase">Throughput</span>
            <motion.span className="text-[12px] font-semibold text-paper tabular-nums">{rateLabel}</motion.span>
          </div>
        </div>

        {/* Uplink out to a Wi-Fi access point, packets running along it */}
        <div className="relative h-[80px] w-[96px]">
          <svg viewBox="0 0 96 80" className="absolute inset-0 overflow-visible">
            <path d={CABLE} fill="none" stroke="rgb(239 238 234 / 0.2)" strokeWidth="2" />
            {!calm &&
              [0, 1, 2].map((p) => (
                <motion.circle
                  key={p}
                  r="2.5"
                  fill="#ff5a1f"
                  style={{ offsetPath: `path("${CABLE}")` }}
                  initial={{ offsetDistance: "0%", opacity: 0 }}
                  animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "linear", delay: 1 + p * 0.45 }}
                />
              ))}
          </svg>
          <span className="absolute right-0 bottom-[8px] grid size-9 place-items-center rounded-full border border-paper/20 bg-char-2 text-ember">
            <Wifi className="size-4" strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Electrical banner artwork: a site going live. Breakers switch on and the
 * load climbs, water runs through the line, the cameras start recording and
 * the network rack lights up port by port. The scene replays every few seconds.
 */
export function SitePanel() {
  const calm = useCalm();
  const { ref, scale } = useStageScale(W, H);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (calm) return;
    const id = window.setInterval(() => setRun((r) => r + 1), CYCLE);
    return () => window.clearInterval(id);
  }, [calm]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="An animated site going live: a distribution board switching its breakers on, water flowing through a pipe line, a four-camera CCTV wall recording and a network rack lighting up its ports."
      className="absolute inset-0 overflow-hidden bg-char-2"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_40%_50%,#24170f_0%,#1c1a18_55%,#121110_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(239_238_234/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(239_238_234/0.04)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
        <div className="hero-glow absolute top-[45%] left-[40%] size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.2),transparent)]" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      </div>

      {/* ---------- Stage ---------- */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 origin-center"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        <CameraWall run={run} calm={calm} />
        <Board run={run} calm={calm} />
        <Rack run={run} calm={calm} />
        <WaterLine run={run} calm={calm} />
      </div>
    </div>
  );
}
