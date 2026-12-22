"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Check, Gauge, Wifi } from "lucide-react";
import { Panel, usePhase } from "@/components/sections/services/service-widgets";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/** Electrical: breakers switch on one by one and the board goes live. */
function ElectricalWidget({ run }: { run: boolean }) {
  const breakers = 6;
  const phase = usePhase(breakers + 3, 650, run, breakers + 2);
  const on = Math.min(phase, breakers);
  const live = on === breakers;
  return (
    <Panel label="Distribution board">
      <div className="grid grid-cols-6 gap-1.5 bg-paper/[0.04] p-2.5 ring-1 ring-paper/10">
        {Array.from({ length: breakers }, (_, i) => {
          const up = i < on;
          return (
            <div key={i} className="grid justify-items-center gap-1.5">
              <span className="relative h-11 w-full bg-char ring-1 ring-paper/15">
                <motion.span
                  animate={{ top: up ? "12%" : "52%" }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className={cn("absolute inset-x-1 h-[36%]", up ? "bg-ember" : "bg-paper/25")}
                />
              </span>
              <span
                className={cn(
                  "size-1 rounded-full transition-colors duration-300",
                  up ? "bg-ember shadow-[0_0_6px_rgb(255_90_31)]" : "bg-paper/15",
                )}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-3 grid gap-1.5">
        <div className="flex items-center justify-between text-[0.625rem] text-paper/60">
          <span>Circuits live</span>
          <span className="tabular-nums text-paper">
            {on}/{breakers}
          </span>
        </div>
        <span className="block h-1.5 overflow-hidden rounded-full bg-paper/10">
          <motion.span
            className="block h-full origin-left rounded-full bg-ember"
            animate={{ scaleX: on / breakers }}
            transition={{ duration: 0.5, ease }}
          />
        </span>
      </div>
      <motion.span
        animate={{ opacity: live ? 1 : 0.35 }}
        className={cn(
          "mt-3 inline-flex w-fit items-center gap-1.5 px-2 py-1 text-[0.625rem] font-bold tracking-[0.12em] uppercase",
          live ? "bg-ember text-char" : "bg-paper/10 text-paper/60",
        )}
      >
        <Check className="size-3" strokeWidth={3} aria-hidden /> {live ? "Tested & safe" : "Wiring"}
      </motion.span>
    </Panel>
  );
}

/** Plumbing: water runs through the pipework while the tank fills. */
function PlumbingWidget({ run }: { run: boolean }) {
  const phase = usePhase(5, 1100, run, 4);
  const level = [0.25, 0.42, 0.6, 0.78, 0.9][phase];
  const pipe = "M8 18 H70 V58 H132 V30 H176";
  return (
    <Panel label="Water supply">
      <div className="flex items-end gap-3">
        <svg viewBox="0 0 184 72" className="h-[4.5rem] flex-1" fill="none" aria-hidden>
          <path d={pipe} stroke="rgb(239 238 234 / 0.14)" strokeWidth="7" strokeLinejoin="round" />
          <motion.path
            d={pipe}
            stroke="#ff5a1f"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 9"
            animate={run ? { strokeDashoffset: [0, -60] } : undefined}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
          {/* Valves */}
          {[
            [70, 38],
            [132, 44],
          ].map(([x, y]) => (
            <g key={`${x}`}>
              <rect x={x - 6} y={y - 6} width="12" height="12" fill="#1c1a18" stroke="rgb(239 238 234 / 0.4)" />
              <circle cx={x} cy={y} r="2" fill="#ff5a1f" />
            </g>
          ))}
        </svg>
        {/* Tank */}
        <div className="relative h-[4.5rem] w-9 shrink-0 overflow-hidden bg-char ring-1 ring-paper/20">
          <motion.span
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ember-3 to-ember/70"
            animate={{ height: `${level * 100}%` }}
            transition={{ duration: 0.9, ease }}
          />
          {[0.25, 0.5, 0.75].map((m) => (
            <span key={m} className="absolute right-0 h-px w-2 bg-paper/30" style={{ bottom: `${m * 100}%` }} />
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        <div className="flex items-center gap-2 bg-paper/[0.04] px-2.5 py-2 ring-1 ring-paper/10">
          <Gauge className="size-3.5 text-ember" aria-hidden />
          <span className="text-[0.625rem] text-paper/60">
            <span className="block text-[0.75rem] font-semibold text-paper tabular-nums">
              {(2.6 + level * 0.8).toFixed(1)} bar
            </span>
            Pressure
          </span>
        </div>
        <div className="flex items-center gap-2 bg-paper/[0.04] px-2.5 py-2 ring-1 ring-paper/10">
          <Check className="size-3.5 text-ember" strokeWidth={3} aria-hidden />
          <span className="text-[0.625rem] text-paper/60">
            <span className="block text-[0.75rem] font-semibold text-paper">No leaks</span>
            Drainage
          </span>
        </div>
      </div>
    </Panel>
  );
}

/** CCTV: four live feeds; motion is picked up on one camera after another. */
function CctvWidget({ run }: { run: boolean }) {
  const alert = usePhase(4, 1800, run, 2);
  const [secs, setSecs] = useState(42);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setSecs((s) => (s + 1) % 60), 1000);
    return () => window.clearInterval(id);
  }, [run]);
  const scenes = [
    "bg-[radial-gradient(80%_80%_at_30%_30%,#3a2116,#121110)]",
    "bg-[radial-gradient(80%_80%_at_70%_40%,#2a2724,#0e0d0c)]",
    "bg-[radial-gradient(80%_80%_at_50%_70%,#33201a,#121110)]",
    "bg-[radial-gradient(80%_80%_at_20%_60%,#2a2724,#0e0d0c)]",
  ];
  return (
    <Panel label="Live cameras">
      <div className="grid grid-cols-2 gap-1">
        {scenes.map((bg, i) => (
          <div
            key={i}
            className={cn(
              "relative aspect-video overflow-hidden transition-shadow duration-300",
              bg,
              alert === i ? "ring-2 ring-ember" : "ring-1 ring-paper/10",
            )}
          >
            {run && (
              <motion.span
                className="absolute inset-x-0 h-px bg-paper/25"
                initial={{ top: "0%" }}
                animate={{ top: ["0%", "100%"] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: i * 0.4 }}
              />
            )}
            <span className="absolute top-1 left-1 text-[0.5rem] font-semibold tracking-[0.1em] text-paper/70">
              CAM {i + 1}
            </span>
            <span className="absolute top-1.5 right-1.5 size-1.5 animate-pulse rounded-full bg-red-500 motion-reduce:animate-none" />
            {alert === i && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 border border-ember"
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-[0.625rem]">
        <span className="flex items-center gap-1.5 font-bold tracking-[0.12em] text-ember uppercase">
          <span className="size-1.5 rounded-full bg-ember" /> Motion · Cam {alert + 1}
        </span>
        <span className="text-paper/60 tabular-nums">REC 21:14:{String(secs).padStart(2, "0")}</span>
      </div>
    </Panel>
  );
}

/** Networking: switch ports link up and traffic flows to the devices. */
function NetworkWidget({ run }: { run: boolean }) {
  const ports = 8;
  const phase = usePhase(ports + 3, 450, run, ports + 2);
  const up = Math.min(phase, ports);
  return (
    <Panel label="Network rack">
      <div className="bg-paper/[0.04] p-2.5 ring-1 ring-paper/10">
        <div className="mb-2 flex items-center justify-between text-[0.5625rem] tracking-[0.14em] text-paper/50 uppercase">
          <span>Switch 01</span>
          <span className="tabular-nums">{up}/{ports} up</span>
        </div>
        <div className="grid grid-cols-8 gap-1">
          {Array.from({ length: ports }, (_, i) => {
            const linked = i < up;
            return (
              <span key={i} className="grid gap-1">
                <span className="flex h-1 gap-0.5">
                  <span className={cn("flex-1 transition-colors", linked ? "bg-ember" : "bg-paper/15")} />
                  <motion.span
                    className={cn("flex-1", linked ? "bg-[#7ee08a]" : "bg-paper/15")}
                    animate={linked && run ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
                    transition={{ duration: 0.4 + (i % 3) * 0.2, repeat: Infinity }}
                  />
                </span>
                <span className="h-3 bg-char ring-1 ring-paper/20" />
              </span>
            );
          })}
        </div>
      </div>
      {/* Uplink to the floor's access point */}
      <div className="relative mt-3 flex items-center gap-2">
        <span className="h-px flex-1 bg-paper/15" />
        {run &&
          [0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute top-1/2 left-0 size-1.5 -translate-y-1/2 rounded-full bg-ember"
              animate={{ left: ["0%", "84%"], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
            />
          ))}
        <span className="grid size-7 place-items-center bg-ember text-char">
          <Wifi className="size-3.5" strokeWidth={2.5} aria-hidden />
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between text-[0.625rem] text-paper/60">
        <span>Fiber uplink</span>
        <span className="font-semibold text-paper tabular-nums">10 Gbps</span>
      </div>
    </Panel>
  );
}

export const electricalWidgets: Record<string, (p: { run: boolean }) => React.ReactNode> = {
  "electrical-contracting": ElectricalWidget,
  "plumbing-contracting": PlumbingWidget,
  "cctv-surveillance": CctvWidget,
  "networking-it-infrastructure": NetworkWidget,
};
