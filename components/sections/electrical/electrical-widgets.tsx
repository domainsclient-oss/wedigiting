"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "motion/react";
import { Check, Fan, Fuel, Gauge, Sun, Wifi, Zap } from "lucide-react";
import { Panel, usePhase } from "@/components/sections/services/service-widgets";
import { cn } from "@/lib/utils";
import { networkWidgets } from "./network-widgets";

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

/* ------------------------------------------------------------------
   Electrical contracting: one scene per building type
------------------------------------------------------------------- */

/** A small status chip: dim while waiting, ember once done. */
function Chip({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-1.5 py-1 text-[0.5625rem] font-bold tracking-[0.12em] uppercase transition-colors duration-500",
        on ? "bg-ember text-char" : "bg-paper/10 text-paper/50",
      )}
    >
      {children}
    </span>
  );
}

/** Individual houses: conduits run from the board and each room lights up. */
function HouseWidget({ run }: { run: boolean }) {
  const rooms = [
    { name: "Living", x: 18, y: 62, cx: 40, cy: 76 },
    { name: "Kitchen", x: 66, y: 62, cx: 88, cy: 76 },
    { name: "Bed 1", x: 18, y: 32, cx: 40, cy: 45 },
    { name: "Bed 2", x: 66, y: 32, cx: 88, cy: 45 },
  ];
  const phase = usePhase(rooms.length + 3, 800, run, rooms.length + 1);
  const lit = Math.min(phase, rooms.length);
  const done = lit === rooms.length;
  return (
    <Panel label="Home circuits">
      <svg viewBox="0 0 184 100" className="w-full" fill="none" aria-hidden>
        {/* Roof and walls */}
        <path d="M8 30 L64 5 L120 30" stroke="rgb(239 238 234 / 0.35)" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="14" y="28" width="100" height="66" stroke="rgb(239 238 234 / 0.25)" />
        {rooms.map((r, i) => {
          const on = i < lit;
          return (
            <g key={r.name}>
              <motion.rect
                x={r.x}
                y={r.y}
                width="44"
                height={i < 2 ? 28 : 26}
                animate={{ fill: on ? "rgb(255 90 31 / 0.28)" : "rgb(239 238 234 / 0.04)" }}
                transition={{ duration: 0.5 }}
              />
              <motion.circle
                cx={r.cx}
                cy={r.y + 6}
                r="2.2"
                animate={{ fill: on ? "#ff5a1f" : "rgb(239 238 234 / 0.2)", opacity: on ? 1 : 0.6 }}
                style={{ filter: on ? "drop-shadow(0 0 4px #ff5a1f)" : "none" }}
              />
              <text x={r.x + 4} y={r.y + (i < 2 ? 24 : 22)} fontSize="6" fill="rgb(239 238 234 / 0.55)">
                {r.name}
              </text>
              {/* Concealed conduit from the board to the room */}
              <motion.path
                d={`M146 ${58 + i * 7} H${r.cx + 10} V${r.cy}`}
                stroke="#ff5a1f"
                strokeWidth="1.2"
                strokeDasharray="3 2"
                initial={false}
                animate={{ pathLength: on ? 1 : 0, opacity: on ? 0.9 : 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </g>
          );
        })}
        {/* Distribution board */}
        <rect x="146" y="50" width="28" height="40" fill="#1c1a18" stroke="rgb(239 238 234 / 0.4)" />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={150 + i * 6}
            y="58"
            width="4"
            height="12"
            fill={i < lit ? "#ff5a1f" : "rgb(239 238 234 / 0.2)"}
            className="transition-[fill] duration-300"
          />
        ))}
        <text x="150" y="84" fontSize="6" fill="rgb(239 238 234 / 0.5)">
          DB
        </text>
      </svg>
      <div className="mt-2 flex items-center justify-between text-[0.625rem] text-paper/60">
        <span>Rooms powered</span>
        <span className="text-paper tabular-nums">
          {lit}/{rooms.length}
        </span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on={lit > 0}>RCCB armed</Chip>
        <Chip on={done}>
          <Check className="size-2.5" strokeWidth={3} aria-hidden /> Earth tested
        </Chip>
      </div>
    </Panel>
  );
}

/** Villas: three phases settle into balance while the supply changes over. */
function VillaWidget({ run }: { run: boolean }) {
  const step = usePhase(4, 1500, run, 3);
  const loads = [
    [86, 38, 57],
    [70, 52, 60],
    [62, 59, 61],
    [60, 60, 60],
  ][step];
  const balanced = step === 3;
  const sources = [
    { name: "Grid", icon: Zap },
    { name: "Solar", icon: Sun },
    { name: "DG set", icon: Fuel },
  ];
  const source = usePhase(sources.length, 2600, run, 0);
  return (
    <Panel label="Three-phase supply">
      <div className="grid grid-cols-3 gap-2 bg-paper/[0.04] p-2.5 ring-1 ring-paper/10">
        {["R", "Y", "B"].map((p, i) => (
          <div key={p} className="grid justify-items-center gap-1.5">
            <span className="relative h-14 w-3 overflow-hidden bg-char ring-1 ring-paper/15">
              <motion.span
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ember-3 to-ember"
                animate={{ height: `${loads[i]}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              />
              <span className="absolute inset-x-0 bottom-[60%] h-px bg-paper/50" />
            </span>
            <span className="text-[0.5625rem] font-semibold tracking-[0.12em] text-paper/70">{p}</span>
            <span className="text-[0.5625rem] text-paper/50 tabular-nums">{Math.round(loads[i] * 0.4)} A</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1">
        {sources.map((s, i) => {
          const Icon = s.icon;
          const active = i === source;
          return (
            <span
              key={s.name}
              className={cn(
                "relative flex items-center justify-center gap-1 py-1.5 text-[0.5625rem] font-semibold tracking-[0.08em] uppercase transition-colors duration-500",
                active ? "text-char" : "text-paper/50 ring-1 ring-paper/10",
              )}
            >
              {active && (
                <motion.span
                  layoutId="villa-source"
                  className="absolute inset-0 -z-10 bg-ember"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className="size-3" strokeWidth={2.2} aria-hidden /> {s.name}
            </span>
          );
        })}
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[0.625rem]">
        <span className="text-paper/60">Changeover · auto</span>
        <motion.span animate={{ opacity: balanced ? 1 : 0.4 }} className="font-semibold text-paper">
          {balanced ? "Load balanced" : "Balancing…"}
        </motion.span>
      </div>
    </Panel>
  );
}

/** Apartments: power climbs the rising main and the block lights floor by floor. */
function ApartmentWidget({ run }: { run: boolean }) {
  const floors = 6;
  const flats = 4;
  const phase = usePhase(floors + 3, 520, run, floors + 1);
  const litFloors = Math.min(phase, floors);
  const done = litFloors === floors;
  // A few windows stay dark, so the block looks lived in rather than uniform.
  const dark = new Set(["1-2", "3-0", "4-3", "5-1"]);
  return (
    <Panel label="Rising mains">
      <div className="flex gap-3">
        {/* Rising main with a pulse climbing it */}
        <div className="relative w-1 shrink-0 bg-paper/10">
          <motion.span
            className="absolute inset-x-0 bottom-0 bg-ember"
            animate={{ height: `${(litFloors / floors) * 100}%` }}
            transition={{ duration: 0.45, ease }}
          />
          {run && (
            <motion.span
              className="absolute left-1/2 size-2 -translate-x-1/2 rounded-full bg-ember shadow-[0_0_8px_#ff5a1f]"
              animate={{ bottom: ["0%", "100%"], opacity: [0, 1, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeIn" }}
            />
          )}
        </div>
        <div className="grid flex-1 gap-1">
          {Array.from({ length: floors }, (_, row) => {
            const f = floors - 1 - row; // top row is the top floor
            const on = f < litFloors;
            return (
              <div key={f} className="flex items-center gap-1">
                <span className="w-4 text-[0.5rem] text-paper/40 tabular-nums">{f === 0 ? "G" : f}</span>
                {Array.from({ length: flats }, (_, n) => {
                  const lit = on && !dark.has(`${f}-${n}`);
                  return (
                    <span
                      key={n}
                      className={cn(
                        "h-3 flex-1 ring-1 transition-[background-color,box-shadow] duration-500",
                        lit
                          ? "bg-ember/80 shadow-[0_0_8px_rgb(255_90_31/0.45)] ring-ember/40"
                          : on
                            ? "bg-paper/10 ring-paper/15"
                            : "bg-char ring-paper/10",
                      )}
                      style={{ transitionDelay: `${n * 60}ms` }}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[0.625rem] text-paper/60">
        <span>Floors energised</span>
        <span className="text-paper tabular-nums">
          {litFloors}/{floors}
        </span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on={litFloors > 0}>Meter room</Chip>
        <Chip on={done}>Lift</Chip>
        <Chip on={done}>Pumps</Chip>
      </div>
    </Panel>
  );
}

/** Commercial: the LT panel's live load trace, split across its feeders. */
function CommercialWidget({ run }: { run: boolean }) {
  const points = 24;
  const [data, setData] = useState(() =>
    Array.from({ length: points }, (_, i) => 62 + Math.round(Math.sin(i / 2.2) * 9 + Math.cos(i / 1.3) * 4)),
  );
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => {
      setData((d) => {
        const last = d[d.length - 1];
        const next = Math.max(44, Math.min(86, last + Math.round((Math.random() - 0.5) * 16)));
        return [...d.slice(1), next];
      });
    }, 700);
    return () => window.clearInterval(id);
  }, [run]);

  const w = 232;
  const h = 56;
  const x = (i: number) => (i / (points - 1)) * w;
  const y = (v: number) => h - ((v - 30) / 70) * h;
  const line = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${w} ${h} L0 ${h} Z`;
  const now = data[data.length - 1];
  const feeders = [
    { name: "Lighting", share: 0.28 },
    { name: "HVAC", share: 0.47 },
    { name: "UPS / raw", share: 0.25 },
  ];

  return (
    <Panel label="LT panel · live load">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="hero-type text-[1.35rem] leading-none tabular-nums">{Math.round(now * 4.6)} kW</span>
        <span className="text-[0.5625rem] tracking-[0.14em] text-paper/50 uppercase">of 450 kW</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" aria-hidden>
        <defs>
          <linearGradient id="lt-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff5a1f" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff5a1f" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[14, 28, 42].map((gy) => (
          <line key={gy} x1="0" x2={w} y1={gy} y2={gy} stroke="rgb(239 238 234 / 0.07)" />
        ))}
        <path d={area} fill="url(#lt-fill)" />
        <path d={line} fill="none" stroke="#ff5a1f" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx={x(points - 1)} cy={y(now)} r="3" fill="#ff5a1f" />
        {run && (
          <motion.circle
            cx={x(points - 1)}
            cy={y(now)}
            fill="none"
            stroke="#ff5a1f"
            initial={{ r: 3, opacity: 0.8 }}
            animate={{ r: 9, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        )}
      </svg>
      <div className="mt-2.5 grid gap-1.5">
        {feeders.map((f, i) => (
          <div key={f.name} className="grid grid-cols-[4.5rem_1fr_2rem] items-center gap-2 text-[0.5625rem] text-paper/60">
            <span>{f.name}</span>
            <span className="block h-1 overflow-hidden rounded-full bg-paper/10">
              <motion.span
                className={cn("block h-full origin-left rounded-full", i === 1 ? "bg-ember" : "bg-ember/55")}
                animate={{ scaleX: Math.min(1, (now / 86) * (0.55 + f.share)) }}
                transition={{ duration: 0.6, ease }}
              />
            </span>
            <span className="text-right text-paper tabular-nums">{Math.round(now * 4.6 * f.share)}</span>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on>UPS ready</Chip>
        <Chip on>Exit lights OK</Chip>
      </div>
    </Panel>
  );
}

/** Industrial: capacitor steps switch in and the power factor climbs to target. */
function IndustrialWidget({ run }: { run: boolean }) {
  const steps = 4;
  const phase = usePhase(steps + 3, 900, run, steps + 1);
  const on = Math.min(phase, steps);
  const pf = [0.76, 0.84, 0.9, 0.95, 0.99][on];
  const t = (pf - 0.7) / 0.3; // 0..1 across the dial

  const angle = useSpring(-90 + t * 180, { stiffness: 90, damping: 14 });
  useEffect(() => {
    angle.set(-90 + t * 180);
  }, [angle, t]);
  const nx = useTransform(angle, (a) => 60 + 38 * Math.sin((a * Math.PI) / 180));
  const ny = useTransform(angle, (a) => 60 - 38 * Math.cos((a * Math.PI) / 180));

  const arc = "M14 60 A46 46 0 0 1 106 60";
  return (
    <Panel label="Power factor correction">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 120 68" className="w-[7.5rem] shrink-0" fill="none" aria-hidden>
          <path d={arc} stroke="rgb(239 238 234 / 0.12)" strokeWidth="7" />
          <motion.path
            d={arc}
            stroke="#ff5a1f"
            strokeWidth="7"
            initial={false}
            animate={{ pathLength: t }}
            transition={{ duration: 0.7, ease }}
          />
          {/* Target band at 0.95 and above */}
          <path d="M105 34 A52 52 0 0 1 112 60" stroke="#7ee08a" strokeWidth="2" />
          <motion.line x1="60" y1="60" x2={nx} y2={ny} stroke="#efeeea" strokeWidth="2" strokeLinecap="round" />
          <circle cx="60" cy="60" r="4" fill="#efeeea" />
        </svg>
        <div className="grid gap-0.5">
          <span className="text-[0.5625rem] tracking-[0.14em] text-paper/50 uppercase">PF</span>
          <span className="hero-type text-[1.6rem] leading-none tabular-nums">{pf.toFixed(2)}</span>
          <span className={cn("text-[0.5625rem] font-semibold", pf >= 0.95 ? "text-[#7ee08a]" : "text-paper/50")}>
            {pf >= 0.95 ? "On target" : "Correcting…"}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 bg-paper/[0.04] p-2 ring-1 ring-paper/10">
        <span className="text-[0.5625rem] tracking-[0.12em] text-paper/50 uppercase">Cap bank</span>
        <div className="flex flex-1 gap-1">
          {Array.from({ length: steps }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-4 flex-1 ring-1 transition-colors duration-300",
                i < on ? "bg-ember ring-ember/50" : "bg-char ring-paper/15",
              )}
            />
          ))}
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        {["M1 · Conveyor", "M2 · Compressor"].map((m, i) => (
          <span key={m} className="flex items-center gap-1.5 bg-paper/[0.04] px-2 py-1.5 text-[0.5625rem] text-paper/70 ring-1 ring-paper/10">
            <motion.span
              className="text-ember"
              animate={run ? { rotate: 360 } : undefined}
              transition={{ duration: 0.9 + i * 0.4, repeat: Infinity, ease: "linear" }}
            >
              <Fan className="size-3.5" aria-hidden />
            </motion.span>
            {m}
          </span>
        ))}
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------
   Plumbing contracting: one scene per service
------------------------------------------------------------------- */

const cold = "#6ec6e6";
const dim = "rgb(239 238 234 / 0.14)";
/** Lets an SVG shape grow from its own bottom edge. */
const fromBottom = { transformBox: "fill-box", transformOrigin: "bottom" } as const;

/** Residential: hot and cold lines reach each fixture, then the system holds its test pressure. */
function ResidentialPlumbingWidget({ run }: { run: boolean }) {
  const fixtures = [
    { name: "Kitchen", x: 70 },
    { name: "Bath", x: 118 },
    { name: "Heater", x: 166 },
  ];
  // 0 dry · 1-3 fixtures connect · 4 pressurising · 5 holding · 6 passed
  const phase = usePhase(7, 900, run, 6);
  const connected = Math.min(phase, fixtures.length);
  const bar = phase < 4 ? 0 : 10;
  const passed = phase === 6;
  const status = ["Connecting", "Connecting", "Connecting", "Connecting", "Pressurising…", "Holding 10 bar", "Passed · no drop"][
    phase
  ];
  return (
    <Panel label="Hot & cold lines">
      <svg viewBox="0 0 184 90" className="w-full" fill="none" aria-hidden>
        {/* Inlet manifold */}
        <rect x="6" y="24" width="14" height="38" fill="#1c1a18" stroke="rgb(239 238 234 / 0.4)" />
        <text x="5" y="72" fontSize="6" fill="rgb(239 238 234 / 0.5)">
          Inlet
        </text>
        {[
          { y: 34, color: cold },
          { y: 50, color: "#ff5a1f" },
        ].map((line) => (
          <g key={line.y}>
            <path d={`M20 ${line.y} H${fixtures[2].x + 4}`} stroke={dim} strokeWidth="5" strokeLinecap="round" />
            {fixtures.map((f, i) => {
              const on = i < connected;
              const from = i === 0 ? 20 : fixtures[i - 1].x;
              const drop = line.color === cold ? f.x - 4 : f.x + 4;
              return (
                <g key={f.name}>
                  <motion.path
                    d={`M${from} ${line.y} H${f.x + 4}`}
                    stroke={line.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="5 6"
                    animate={{
                      opacity: on ? 1 : 0,
                      strokeDashoffset: run && on ? [0, -22] : 0,
                    }}
                    transition={{
                      opacity: { duration: 0.4 },
                      strokeDashoffset: { duration: 0.9, repeat: Infinity, ease: "linear" },
                    }}
                  />
                  <motion.path
                    d={`M${drop} ${line.y} V64`}
                    stroke={line.color}
                    strokeWidth="1.5"
                    initial={false}
                    animate={{ pathLength: on ? 1 : 0, opacity: on ? 0.9 : 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut", delay: 0.2 }}
                  />
                </g>
              );
            })}
          </g>
        ))}
        {fixtures.map((f, i) => {
          const on = i < connected;
          return (
            <g key={f.name}>
              <motion.rect
                x={f.x - 15}
                y="64"
                width="30"
                height="16"
                stroke="rgb(239 238 234 / 0.3)"
                animate={{ fill: on ? "rgb(255 90 31 / 0.22)" : "rgb(239 238 234 / 0.04)" }}
                transition={{ duration: 0.5 }}
              />
              <text x={f.x} y="75" fontSize="6" textAnchor="middle" fill={on ? "#efeeea" : "rgb(239 238 234 / 0.45)"}>
                {f.name}
              </text>
            </g>
          );
        })}
        <text x="24" y="30" fontSize="5.5" fill={cold}>
          Cold
        </text>
        <text x="24" y="46" fontSize="5.5" fill="#ff5a1f">
          Hot
        </text>
      </svg>
      <div className="mt-2 grid gap-1.5">
        <div className="flex items-center justify-between text-[0.625rem] text-paper/60">
          <span className="flex items-center gap-1.5">
            <Gauge className="size-3 text-ember" aria-hidden /> Pressure test
          </span>
          <span className={cn("tabular-nums", passed ? "font-semibold text-[#7ee08a]" : "text-paper")}>{status}</span>
        </div>
        <span className="block h-1.5 overflow-hidden rounded-full bg-paper/10">
          <motion.span
            className={cn("block h-full origin-left rounded-full", passed ? "bg-[#7ee08a]" : "bg-ember")}
            animate={{ scaleX: bar / 10 }}
            transition={{ duration: 0.8, ease }}
          />
        </span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on={connected > 0}>Concealed CPVC</Chip>
        <Chip on={passed}>
          <Check className="size-2.5" strokeWidth={3} aria-hidden /> Leak tested
        </Chip>
      </div>
    </Panel>
  );
}

/** Villas: the motor lifts water from the sump to the overhead tank and cuts off when it's full. */
function VillaPlumbingWidget({ run }: { run: boolean }) {
  const phase = usePhase(6, 1000, run, 5);
  const oht = [0.18, 0.36, 0.54, 0.72, 0.9, 0.95][phase];
  const sump = 0.9 - (oht - 0.18) * 0.75;
  const pumping = run && phase < 5;
  const riser = "M78 84 H92 V13 H118";
  const downtake = "M158 16 H170 V66";
  return (
    <Panel label="Sump to overhead tank">
      <svg viewBox="0 0 184 100" className="w-full" fill="none" aria-hidden>
        {/* Ground */}
        <line x1="0" x2="184" y1="72" y2="72" stroke="rgb(239 238 234 / 0.3)" strokeDasharray="2 3" />
        {/* Villa floors */}
        <rect x="98" y="24" width="80" height="48" stroke="rgb(239 238 234 / 0.25)" />
        {[40, 56].map((y) => (
          <line key={y} x1="98" x2="178" y1={y} y2={y} stroke="rgb(239 238 234 / 0.15)" />
        ))}
        {["2", "1", "G"].map((f, i) => (
          <g key={f}>
            <text x="102" y={34 + i * 16} fontSize="6" fill="rgb(239 238 234 / 0.45)">
              {f}
            </text>
            <motion.circle
              cx={162}
              cy={32 + i * 16}
              r="2"
              animate={{ fill: oht > 0.3 ? "#ff5a1f" : "rgb(239 238 234 / 0.2)" }}
              style={{ filter: oht > 0.3 ? "drop-shadow(0 0 3px #ff5a1f)" : "none" }}
            />
          </g>
        ))}
        {/* Pipes */}
        <path d={riser} stroke={dim} strokeWidth="5" strokeLinejoin="round" />
        <path d={downtake} stroke={dim} strokeWidth="4" strokeLinejoin="round" />
        <motion.path
          d={riser}
          stroke="#ff5a1f"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeDasharray="5 6"
          animate={{ opacity: phase < 5 ? 1 : 0.15, strokeDashoffset: pumping ? [0, -22] : 0 }}
          transition={{ opacity: { duration: 0.4 }, strokeDashoffset: { duration: 0.7, repeat: Infinity, ease: "linear" } }}
        />
        <motion.path
          d={downtake}
          stroke="#ff5a1f"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeDasharray="4 5"
          animate={{ strokeDashoffset: run ? [0, -18] : 0 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        />
        {/* Overhead tank */}
        <rect x="118" y="4" width="40" height="18" fill="#1c1a18" stroke="rgb(239 238 234 / 0.45)" />
        <motion.rect
          x="119"
          y="5"
          width="38"
          height="16"
          fill="rgb(255 90 31 / 0.7)"
          style={fromBottom}
          initial={false}
          animate={{ scaleY: oht }}
          transition={{ duration: 0.9, ease }}
        />
        <text x="138" y="15" fontSize="5.5" textAnchor="middle" fill="#efeeea">
          OHT
        </text>
        {/* Sump */}
        <rect x="10" y="76" width="44" height="20" fill="#1c1a18" stroke="rgb(239 238 234 / 0.45)" />
        <motion.rect
          x="11"
          y="77"
          width="42"
          height="18"
          fill="rgb(255 90 31 / 0.45)"
          style={fromBottom}
          initial={false}
          animate={{ scaleY: sump }}
          transition={{ duration: 0.9, ease }}
        />
        <text x="32" y="89" fontSize="5.5" textAnchor="middle" fill="#efeeea">
          Sump
        </text>
        <path d="M54 84 H66" stroke={dim} strokeWidth="5" />
        {/* Motor with a turning impeller */}
        <circle cx="72" cy="84" r="7" fill="#1c1a18" stroke="rgb(239 238 234 / 0.5)" />
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={pumping ? { rotate: 360 } : { rotate: 0 }}
          transition={pumping ? { duration: 0.6, repeat: Infinity, ease: "linear" } : { duration: 0.4 }}
        >
          {[0, 60, 120].map((a) => (
            <line
              key={a}
              x1={72 - 4.5 * Math.cos((a * Math.PI) / 180)}
              y1={84 - 4.5 * Math.sin((a * Math.PI) / 180)}
              x2={72 + 4.5 * Math.cos((a * Math.PI) / 180)}
              y2={84 + 4.5 * Math.sin((a * Math.PI) / 180)}
              stroke="#ff5a1f"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          ))}
        </motion.g>
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {[
          { name: "Overhead", value: oht },
          { name: "Sump", value: sump },
        ].map((t) => (
          <div key={t.name} className="flex items-center justify-between bg-paper/[0.04] px-2.5 py-1.5 ring-1 ring-paper/10">
            <span className="text-[0.5625rem] text-paper/60">{t.name}</span>
            <span className="text-[0.75rem] font-semibold text-paper tabular-nums">{Math.round(t.value * 100)}%</span>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[0.625rem]">
        <span className="text-paper/60">Motor · {phase < 5 ? "running" : "auto cut-off"}</span>
        <Chip on={phase === 5}>
          <Check className="size-2.5" strokeWidth={3} aria-hidden /> Tank full
        </Chip>
      </div>
    </Panel>
  );
}

/** One digit of a rolling meter: the column slides to the number. */
function MeterDigit({ value }: { value: number }) {
  return (
    <span className="relative h-5 w-3.5 overflow-hidden bg-char ring-1 ring-paper/15">
      <motion.span
        className="absolute inset-x-0 top-0 grid"
        animate={{ y: `${-value * 1.25}rem` }}
        transition={{ type: "spring", stiffness: 160, damping: 22 }}
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="grid h-5 place-items-center text-[0.75rem] font-semibold text-paper tabular-nums">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Commercial: the main meter rolls on, duty and standby pumps swap, each zone draws what it needs. */
function CommercialPlumbingWidget({ run }: { run: boolean }) {
  const [litres, setLitres] = useState(48213);
  const [demand, setDemand] = useState([0.62, 0.38]);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => {
      setLitres((l) => (l + 4 + Math.floor(Math.random() * 9)) % 1_000_000);
      setDemand((d) => d.map((v) => Math.max(0.2, Math.min(0.92, v + (Math.random() - 0.5) * 0.3))));
    }, 800);
    return () => window.clearInterval(id);
  }, [run]);
  const duty = usePhase(2, 4200, run, 0);
  const digits = String(litres).padStart(6, "0").split("").map(Number);
  const zones = [
    { name: "Washrooms", value: demand[0] },
    { name: "Pantry", value: demand[1] },
  ];
  return (
    <Panel label="Pump room">
      <div className="flex items-center justify-between bg-paper/[0.04] p-2.5 ring-1 ring-paper/10">
        <span className="grid gap-0.5 text-[0.5625rem] tracking-[0.12em] text-paper/50 uppercase">
          Main meter
          <span className="tracking-normal normal-case">litres</span>
        </span>
        <span className="flex gap-0.5">
          {digits.map((d, i) => (
            <MeterDigit key={i} value={d} />
          ))}
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-1">
        {["Pump A", "Pump B"].map((p, i) => {
          const active = i === duty;
          return (
            <span
              key={p}
              className={cn(
                "relative flex items-center justify-center gap-1.5 py-1.5 text-[0.5625rem] font-semibold tracking-[0.08em] uppercase transition-colors duration-500",
                active ? "text-char" : "text-paper/50 ring-1 ring-paper/10",
              )}
            >
              {active && (
                <motion.span
                  layoutId="pump-duty"
                  className="absolute inset-0 -z-10 bg-ember"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <motion.span
                animate={active && run ? { rotate: 360 } : { rotate: 0 }}
                transition={active && run ? { duration: 0.8, repeat: Infinity, ease: "linear" } : { duration: 0.3 }}
              >
                <Fan className="size-3" aria-hidden />
              </motion.span>
              {p} · {active ? "duty" : "standby"}
            </span>
          );
        })}
      </div>
      <div className="mt-2.5 grid gap-1.5">
        {zones.map((z) => (
          <div key={z.name} className="grid grid-cols-[4.5rem_1fr_2.25rem] items-center gap-2 text-[0.5625rem] text-paper/60">
            <span>{z.name}</span>
            <span className="block h-1 overflow-hidden rounded-full bg-paper/10">
              <motion.span
                className="block h-full origin-left rounded-full bg-ember"
                animate={{ scaleX: z.value }}
                transition={{ duration: 0.6, ease }}
              />
            </span>
            <span className="text-right text-paper tabular-nums">{Math.round(z.value * 120)} L/m</span>
          </div>
        ))}
        <div className="grid grid-cols-[4.5rem_1fr_2.25rem] items-center gap-2 text-[0.5625rem] text-paper/60">
          <span>Fire line</span>
          <span className="block h-1 rounded-full bg-[#7ee08a]/80" />
          <span className="text-right font-semibold text-[#7ee08a] tabular-nums">7 bar</span>
        </div>
      </div>
    </Panel>
  );
}

/** Pipelines: lengths are lowered into the trench, flushed, tested and backfilled. */
function WaterPipelinesWidget({ run }: { run: boolean }) {
  const lengths = 6;
  // 0-6 laying · 7 flushing · 8 testing · 9 backfilled
  const phase = usePhase(lengths + 4, 650, run, lengths + 3);
  const laid = Math.min(phase, lengths);
  const flushing = phase === 7;
  const tested = phase >= 8;
  const backfilled = phase === 9;
  const seg = 34;
  const x0 = 10;
  return (
    <Panel label="Underground main">
      <svg viewBox="0 0 236 76" className="w-full" fill="none" aria-hidden>
        {/* Ground surface and trench */}
        <path d="M0 22 H236" stroke="rgb(239 238 234 / 0.35)" />
        {Array.from({ length: 24 }, (_, i) => (
          <line key={i} x1={4 + i * 10} x2={7 + i * 10} y1="22" y2="18" stroke="rgb(239 238 234 / 0.18)" />
        ))}
        <rect x={x0 - 2} y="22" width={lengths * seg + 4} height="34" fill="rgb(239 238 234 / 0.03)" />
        <path d={`M${x0 - 2} 22 V56 H${x0 + lengths * seg + 2} V22`} stroke="rgb(239 238 234 / 0.25)" strokeDasharray="2 2" />
        {Array.from({ length: 30 }, (_, i) => (
          <circle key={i} cx={6 + ((i * 37) % 226)} cy={60 + ((i * 13) % 14)} r="0.8" fill="rgb(239 238 234 / 0.18)" />
        ))}
        {/* Pipe lengths */}
        {Array.from({ length: lengths }, (_, i) => {
          const on = i < laid;
          return (
            <motion.rect
              key={i}
              x={x0 + i * seg + 1}
              y="42"
              width={seg - 2}
              height="9"
              rx="1"
              fill={on ? "#2a2724" : "transparent"}
              stroke={on ? "rgb(239 238 234 / 0.55)" : "rgb(239 238 234 / 0.12)"}
              strokeDasharray={on ? undefined : "2 2"}
              initial={false}
              animate={{ y: on ? 0 : -26, opacity: on ? 1 : 0.5 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            />
          );
        })}
        {/* Flushing flow through the finished line */}
        <motion.path
          d={`M${x0 + 4} 46.5 H${x0 + lengths * seg - 4}`}
          stroke={tested ? "#7ee08a" : "#ff5a1f"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 7"
          animate={{ opacity: phase >= 7 ? 1 : 0, strokeDashoffset: run && flushing ? [0, -26] : 0 }}
          transition={{ opacity: { duration: 0.3 }, strokeDashoffset: { duration: 0.5, repeat: Infinity, ease: "linear" } }}
        />
        {/* Laying head marker */}
        <motion.g
          initial={false}
          animate={{ x: Math.min(laid, lengths - 1) * seg, opacity: phase < lengths ? 1 : 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <line x1={x0 + seg / 2} x2={x0 + seg / 2} y1="6" y2="30" stroke="#ff5a1f" strokeDasharray="2 2" />
          <text x={x0 + seg / 2} y="5" fontSize="5.5" textAnchor="middle" fill="#ff5a1f">
            CH 0+{String(laid * 30).padStart(3, "0")}
          </text>
        </motion.g>
        {/* Backfill */}
        <motion.rect
          x={x0 - 2}
          y="22"
          width={lengths * seg + 4}
          height="16"
          fill="rgb(120 96 76 / 0.45)"
          style={fromBottom}
          initial={false}
          animate={{ scaleY: backfilled ? 1 : 0 }}
          transition={{ duration: 0.6, ease }}
        />
        {/* Valve chamber */}
        <rect x="218" y="32" width="14" height="24" fill="#1c1a18" stroke="rgb(239 238 234 / 0.45)" />
        <circle cx="225" cy="46.5" r="2.5" fill={tested ? "#7ee08a" : "#ff5a1f"} />
      </svg>
      <div className="mt-2 grid gap-1.5">
        <div className="flex items-center justify-between text-[0.625rem] text-paper/60">
          <span>Main laid</span>
          <span className="text-paper tabular-nums">{laid * 30} / 180 m</span>
        </div>
        <span className="block h-1.5 overflow-hidden rounded-full bg-paper/10">
          <motion.span
            className="block h-full origin-left rounded-full bg-ember"
            animate={{ scaleX: laid / lengths }}
            transition={{ duration: 0.45, ease }}
          />
        </span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on={laid > 0}>HDPE PN10</Chip>
        <Chip on={phase >= 7}>Flushed</Chip>
        <Chip on={tested}>
          <Check className="size-2.5" strokeWidth={3} aria-hidden /> Tested
        </Chip>
      </div>
    </Panel>
  );
}

/** Drainage: waste runs down the soil line at its fall, through the chamber and out to the sewer. */
function DrainageWidget({ run }: { run: boolean }) {
  const checks = ["Fall 1:40", "Trap seal", "Vented", "Flow clear"];
  const passed = usePhase(checks.length + 2, 900, run, checks.length + 1);
  const ok = Math.min(passed, checks.length);
  const start = { x: 20, y: 22 };
  const end = { x: 188, y: 58 };
  return (
    <Panel label="Soil & waste line">
      <svg viewBox="0 0 236 86" className="w-full" fill="none" aria-hidden>
        {/* Vent stack */}
        <path d={`M${start.x} 2 V${start.y}`} stroke={dim} strokeWidth="4" />
        <text x={start.x + 5} y="8" fontSize="5.5" fill="rgb(239 238 234 / 0.5)">
          Vent
        </text>
        {/* Fixture outlets */}
        {[
          { x: 58, label: "WC" },
          { x: 104, label: "Basin" },
          { x: 148, label: "Floor trap" },
        ].map((f) => {
          const y = start.y + ((f.x - start.x) / (end.x - start.x)) * (end.y - start.y);
          return (
            <g key={f.label}>
              <path d={`M${f.x} ${y - 14} V${y - 2}`} stroke={dim} strokeWidth="3" />
              <text x={f.x} y={y - 17} fontSize="5.5" textAnchor="middle" fill="rgb(239 238 234 / 0.5)">
                {f.label}
              </text>
            </g>
          );
        })}
        {/* The soil pipe, laid to fall */}
        <path d={`M${start.x} ${start.y} L${end.x} ${end.y}`} stroke={dim} strokeWidth="6" strokeLinecap="round" />
        {/* Fall marker */}
        <path d={`M${start.x + 8} ${start.y + 12} H${start.x + 34}`} stroke="rgb(239 238 234 / 0.3)" strokeDasharray="2 2" />
        <text x={start.x + 10} y={start.y + 20} fontSize="5.5" fill="#ff5a1f">
          1:40
        </text>
        {/* Inspection chamber and sewer */}
        <rect x="186" y="50" width="22" height="30" fill="#1c1a18" stroke="rgb(239 238 234 / 0.45)" />
        <line x1="184" x2="210" y1="50" y2="50" stroke="rgb(239 238 234 / 0.7)" strokeWidth="2" />
        <path d="M208 74 H236" stroke={dim} strokeWidth="6" />
        <text x="197" y="45" fontSize="5.5" textAnchor="middle" fill="rgb(239 238 234 / 0.5)">
          IC
        </text>
        {/* Waste flowing down the fall, dropping through the chamber, out to the sewer */}
        {run &&
          [0, 1, 2, 3].map((i) => (
            <motion.circle
              key={i}
              r="2.2"
              fill="#ff5a1f"
              initial={{ cx: start.x, cy: start.y, opacity: 0 }}
              animate={{
                cx: [start.x + 2, end.x - 2, 197, 197, 236],
                cy: [start.y + 1, end.y, 60, 74, 74],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{ duration: 2.8, times: [0, 0.6, 0.7, 0.8, 1], repeat: Infinity, delay: i * 0.7, ease: "linear" }}
            />
          ))}
        {!run && <circle cx="120" cy={start.y + (100 / 168) * 36} r="2.2" fill="#ff5a1f" />}
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-1">
        {checks.map((c, i) => {
          const done = i < ok;
          return (
            <span
              key={c}
              className={cn(
                "flex items-center gap-1.5 px-2 py-1.5 text-[0.5625rem] ring-1 transition-colors duration-500",
                done ? "bg-ember/15 text-paper ring-ember/40" : "bg-paper/[0.04] text-paper/50 ring-paper/10",
              )}
            >
              <Check
                className={cn("size-3 transition-colors", done ? "text-ember" : "text-paper/25")}
                strokeWidth={3}
                aria-hidden
              />
              {c}
            </span>
          );
        })}
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[0.625rem]">
        <span className="text-paper/60">Backflow</span>
        <span className={cn("font-semibold", ok === checks.length ? "text-[#7ee08a]" : "text-paper/60")}>
          {ok === checks.length ? "None · drains clean" : "Checking…"}
        </span>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------
   CCTV surveillance: one scene per service
------------------------------------------------------------------- */

/** The wedge a camera sees, from its mount point. Angles in SVG degrees (0 = right, 90 = down). */
function cone(cx: number, cy: number, angle: number, spread: number, r: number) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const a1 = rad(angle - spread / 2);
  const a2 = rad(angle + spread / 2);
  const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  return `M${cx} ${cy} L${p(a1)} A${r} ${r} 0 0 1 ${p(a2)} Z`;
}

/** IP cameras: each camera goes up, its view fills the plan, then a visitor is tracked across it. */
function IpCameraWidget({ run }: { run: boolean }) {
  const cams = [
    { x: 12, y: 12, angle: 42, spread: 64, r: 118, sweep: 7 },
    { x: 224, y: 12, angle: 138, spread: 64, r: 118, sweep: -7 },
    { x: 118, y: 104, angle: 270, spread: 78, r: 74, sweep: 9 },
  ];
  // 0 bare · 1-3 cameras placed · 4-8 tracking
  const phase = usePhase(9, 900, run, 8);
  const placed = Math.min(phase, cams.length);
  const tracking = phase > cams.length;
  const coverage = [0, 41, 73, 100][placed];
  return (
    <Panel label="Camera coverage">
      <svg viewBox="0 0 236 112" className="w-full" fill="none" aria-hidden>
        {/* Plot: building, gate and drive */}
        <rect x="4" y="4" width="228" height="104" stroke="rgb(239 238 234 / 0.2)" strokeDasharray="3 3" />
        <rect x="70" y="30" width="96" height="44" fill="rgb(239 238 234 / 0.04)" stroke="rgb(239 238 234 / 0.3)" />
        <text x="118" y="55" fontSize="6" textAnchor="middle" fill="rgb(239 238 234 / 0.45)">
          Building
        </text>
        <path d="M100 108 V96 M136 108 V96" stroke="rgb(239 238 234 / 0.35)" />
        <text x="118" y="94" fontSize="5.5" textAnchor="middle" fill="rgb(239 238 234 / 0.4)">
          Gate
        </text>
        {cams.map((c, i) => {
          const on = i < placed;
          return (
            <g key={i}>
              <motion.g
                style={{ transformBox: "view-box", transformOrigin: `${c.x}px ${c.y}px` }}
                initial={false}
                animate={
                  on && run
                    ? { opacity: 1, scale: 1, rotate: [0, c.sweep, 0, -c.sweep, 0] }
                    : { opacity: on ? 1 : 0, scale: on ? 1 : 0.4, rotate: 0 }
                }
                transition={{
                  opacity: { duration: 0.5 },
                  scale: { duration: 0.7, ease },
                  rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <path
                  d={cone(c.x, c.y, c.angle, c.spread, c.r)}
                  fill="rgb(255 90 31 / 0.13)"
                  stroke="rgb(255 90 31 / 0.45)"
                  strokeWidth="0.8"
                />
              </motion.g>
              <motion.circle
                cx={c.x}
                cy={c.y}
                r="3.5"
                stroke="#efeeea"
                strokeWidth="1"
                initial={false}
                animate={{ fill: on ? "#ff5a1f" : "#1c1a18" }}
                style={{ filter: on ? "drop-shadow(0 0 4px #ff5a1f)" : "none" }}
              />
            </g>
          );
        })}
        {/* A visitor walks in through the gate and round the building; the box follows them */}
        <motion.g
          initial={false}
          animate={
            tracking && run
              ? { x: [118, 118, 52, 40, 60], y: [112, 88, 84, 40, 18], opacity: [0, 1, 1, 1, 0] }
              : { x: 52, y: 84, opacity: tracking ? 1 : 0 }
          }
          transition={tracking && run ? { duration: 4.5, times: [0, 0.15, 0.45, 0.75, 1], ease: "linear" } : { duration: 0.3 }}
        >
          <circle r="2.4" fill="#efeeea" />
          <rect x="-7" y="-8" width="14" height="16" stroke="#ff5a1f" strokeWidth="1" />
          <text x="9" y="-3" fontSize="5.5" fill="#ff5a1f">
            Person 97%
          </text>
        </motion.g>
      </svg>
      <div className="mt-2 grid gap-1.5">
        <div className="flex items-center justify-between text-[0.625rem] text-paper/60">
          <span>Area covered · {placed}/3 cameras</span>
          <span className="text-paper tabular-nums">{coverage}%</span>
        </div>
        <span className="block h-1.5 overflow-hidden rounded-full bg-paper/10">
          <motion.span
            className="block h-full origin-left rounded-full bg-ember"
            animate={{ scaleX: coverage / 100 }}
            transition={{ duration: 0.6, ease }}
          />
        </span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on={placed > 0}>PoE</Chip>
        <Chip on={placed === cams.length}>No blind spots</Chip>
        <Chip on={tracking}>Motion zones</Chip>
      </div>
    </Panel>
  );
}

/** HD CCTV: an old grainy feed is upgraded step by step until it is sharp. */
function HdCctvWidget({ run }: { run: boolean }) {
  const steps = [
    { name: "Old analog", res: "480p", blur: 2.6, grid: 11 },
    { name: "HD", res: "720p", blur: 1.4, grid: 7 },
    { name: "Full HD", res: "1080p", blur: 0.5, grid: 4 },
    { name: "Ultra HD", res: "5 MP", blur: 0, grid: 0 },
  ];
  const phase = usePhase(steps.length + 1, 1300, run, steps.length);
  const step = Math.min(phase, steps.length - 1);
  const s = steps[step];
  return (
    <Panel label="HD upgrade">
      <div className="relative aspect-video overflow-hidden bg-[#121110] ring-1 ring-paper/10">
        <motion.div className="absolute inset-0" animate={{ filter: `blur(${s.blur}px)` }} transition={{ duration: 0.7, ease }}>
          <svg viewBox="0 0 160 90" className="size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <defs>
              <linearGradient id="hd-sky" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#2a211c" />
                <stop offset="100%" stopColor="#141210" />
              </linearGradient>
            </defs>
            <rect width="160" height="90" fill="url(#hd-sky)" />
            {/* Shop front */}
            <rect x="22" y="18" width="116" height="56" fill="#1d1b19" stroke="rgb(239 238 234 / 0.25)" />
            <rect x="30" y="26" width="38" height="30" fill="rgb(255 90 31 / 0.16)" stroke="rgb(239 238 234 / 0.3)" />
            <rect x="92" y="26" width="38" height="30" fill="rgb(255 90 31 / 0.1)" stroke="rgb(239 238 234 / 0.3)" />
            <rect x="72" y="34" width="16" height="40" fill="#0f0e0d" stroke="rgb(239 238 234 / 0.35)" />
            <text x="80" y="15" fontSize="6" textAnchor="middle" fill="#efeeea" fontWeight="600" letterSpacing="1">
              OPEN 24H
            </text>
            <rect x="0" y="74" width="160" height="16" fill="#181614" />
            {/* A passer-by */}
            <motion.g
              initial={false}
              animate={run ? { x: [-14, 174] } : { x: 112 }}
              transition={run ? { duration: 7, repeat: Infinity, ease: "linear" } : { duration: 0 }}
            >
              <circle cx="0" cy="54" r="3.4" fill="#cfc7bd" />
              <path d="M-4 59 h8 l1 14 h-10 z" fill="#8a3c1e" />
              <path d="M-3 73 v8 M3 73 v8" stroke="#cfc7bd" strokeWidth="2" />
            </motion.g>
          </svg>
        </motion.div>
        {/* Pixel grid that tightens as the resolution goes up */}
        <motion.div
          aria-hidden
          className="absolute inset-0"
          animate={{ opacity: s.grid ? 0.55 : 0 }}
          style={{
            backgroundImage:
              "linear-gradient(rgb(0 0 0 / 0.5) 1px, transparent 1px), linear-gradient(90deg, rgb(0 0 0 / 0.5) 1px, transparent 1px)",
            backgroundSize: s.grid ? `${s.grid}px ${s.grid}px` : "1px 1px",
          }}
        />
        {run && (
          <motion.span
            className="absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-paper/[0.06] to-transparent"
            animate={{ top: ["-20%", "110%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          />
        )}
        <span className="absolute top-1.5 left-1.5 bg-char/70 px-1 text-[0.5rem] font-semibold tracking-[0.1em] text-paper/80">
          CAM 03 · ENTRANCE
        </span>
        <motion.span
          key={s.res}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "absolute top-1.5 right-1.5 px-1 text-[0.5rem] font-bold tracking-[0.1em]",
            step === steps.length - 1 ? "bg-ember text-char" : "bg-char/70 text-paper/80",
          )}
        >
          {s.res}
        </motion.span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1">
        {steps.map((st, i) => (
          <span key={st.res} className="grid gap-1">
            <span
              className={cn("h-1 transition-colors duration-500", i <= step ? "bg-ember" : "bg-paper/15")}
              style={{ transitionDelay: `${i * 40}ms` }}
            />
            <span className={cn("text-[0.5rem] tracking-[0.06em] transition-colors", i === step ? "text-paper" : "text-paper/40")}>
              {st.name}
            </span>
          </span>
        ))}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on>Dome</Chip>
        <Chip on>Bullet</Chip>
        <Chip on={step === steps.length - 1}>
          <Check className="size-2.5" strokeWidth={3} aria-hidden /> Upgraded
        </Chip>
      </div>
    </Panel>
  );
}

/** NVR & DVR: drives write in the recorder while the day's recording fills in, motion events marked. */
function NvrWidget({ run }: { run: boolean }) {
  const [used, setUsed] = useState(5.84);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setUsed((u) => (u >= 7.6 ? 5.84 : +(u + 0.02).toFixed(2))), 600);
    return () => window.clearInterval(id);
  }, [run]);
  const events = [
    [0.07, 0.03],
    [0.24, 0.05],
    [0.33, 0.02],
    [0.52, 0.06],
    [0.71, 0.03],
    [0.86, 0.04],
  ];
  const modes = ["Continuous", "Motion", "Schedule"];
  const mode = usePhase(modes.length, 2200, run, 1);
  return (
    <Panel label="Network video recorder">
      {/* The recorder: drive bays with activity lights */}
      <div className="flex items-center gap-2 bg-paper/[0.04] p-2.5 ring-1 ring-paper/10">
        <div className="grid flex-1 grid-cols-4 gap-1">
          {[0, 1, 2, 3].map((d) => (
            <span key={d} className="relative flex h-7 items-end justify-between bg-char px-1 pb-1 ring-1 ring-paper/15">
              <span className="text-[0.4375rem] text-paper/40">HDD{d + 1}</span>
              <motion.span
                className="size-1 rounded-full bg-[#7ee08a]"
                animate={run ? { opacity: [1, 0.15, 1, 0.4, 1] } : { opacity: 1 }}
                transition={{ duration: 0.5 + d * 0.23, repeat: Infinity }}
              />
            </span>
          ))}
        </div>
        <span className="grid gap-0.5 text-right">
          <span className="text-[0.5rem] tracking-[0.14em] text-paper/50 uppercase">16 ch</span>
          <span className="flex items-center gap-1 text-[0.5625rem] font-bold tracking-[0.1em] text-ember uppercase">
            <span className="size-1.5 animate-pulse rounded-full bg-red-500 motion-reduce:animate-none" /> Rec
          </span>
        </span>
      </div>
      {/* 24-hour timeline */}
      <div className="mt-3">
        <div className="mb-1 flex justify-between text-[0.5rem] text-paper/40 tabular-nums">
          {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="relative h-5 overflow-hidden bg-paper/[0.06] ring-1 ring-paper/10">
          <span className="absolute inset-y-[35%] inset-x-0 bg-paper/20" />
          {events.map(([at, w], i) => (
            <motion.span
              key={i}
              className="absolute inset-y-0 bg-ember/80"
              style={{ left: `${at * 100}%`, width: `${w * 100}%` }}
              animate={run ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.85 }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
          <motion.span
            className="absolute inset-y-0 w-px bg-paper shadow-[0_0_6px_#efeeea]"
            initial={false}
            animate={run ? { left: ["0%", "100%"] } : { left: "62%" }}
            transition={run ? { duration: 6, repeat: Infinity, ease: "linear" } : { duration: 0 }}
          />
        </div>
        <div className="mt-1.5 flex items-center gap-3 text-[0.5rem] text-paper/50">
          <span className="flex items-center gap-1">
            <span className="h-1 w-2.5 bg-paper/30" /> Continuous
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1 w-2.5 bg-ember" /> Motion events
          </span>
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        <div className="bg-paper/[0.04] px-2.5 py-1.5 ring-1 ring-paper/10">
          <span className="block text-[0.75rem] font-semibold text-paper tabular-nums">{used.toFixed(2)} / 8 TB</span>
          <span className="text-[0.5625rem] text-paper/60">Storage used</span>
        </div>
        <div className="bg-paper/[0.04] px-2.5 py-1.5 ring-1 ring-paper/10">
          <span className="block text-[0.75rem] font-semibold text-paper tabular-nums">30 days</span>
          <span className="text-[0.5625rem] text-paper/60">Footage kept</span>
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-1">
        {modes.map((m, i) => {
          const active = i === mode;
          return (
            <span
              key={m}
              className={cn(
                "relative py-1.5 text-center text-[0.5625rem] font-semibold tracking-[0.06em] uppercase transition-colors duration-500",
                active ? "text-char" : "text-paper/50 ring-1 ring-paper/10",
              )}
            >
              {active && (
                <motion.span
                  layoutId="nvr-mode"
                  className="absolute inset-0 -z-10 bg-ember"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {m}
            </span>
          );
        })}
      </div>
    </Panel>
  );
}

/** Cabling: runs are pulled from each camera to the PoE switch, then every run is tested. */
function CablingWidget({ run }: { run: boolean }) {
  const runs = [
    { y: 12, port: 0, length: 38 },
    { y: 36, port: 1, length: 54 },
    { y: 60, port: 2, length: 71 },
    { y: 84, port: 3, length: 92 },
  ];
  // 0 bare · 1-4 runs pulled · 5-8 tested · 9 done
  const phase = usePhase(10, 600, run, 9);
  const pulled = Math.min(phase, runs.length);
  const tested = Math.max(0, Math.min(phase - runs.length, runs.length));
  const watts = pulled * 6.5 + tested * 2.1;
  return (
    <Panel label="Cable runs · PoE">
      <svg viewBox="0 0 236 96" className="w-full" fill="none" aria-hidden>
        {/* Conduit channel */}
        <rect x="74" y="2" width="36" height="92" fill="rgb(239 238 234 / 0.03)" stroke="rgb(239 238 234 / 0.15)" strokeDasharray="2 3" />
        <text x="92" y="93" fontSize="5" textAnchor="middle" fill="rgb(239 238 234 / 0.35)">
          conduit
        </text>
        {runs.map((r, i) => {
          const on = i < pulled;
          const ok = i < tested;
          const py = 30 + r.port * 12;
          const d = `M28 ${r.y} H${80 + i * 8} V${py} H164`;
          return (
            <g key={i}>
              {/* Camera */}
              <rect x="6" y={r.y - 6} width="16" height="12" rx="1.5" fill="#1c1a18" stroke="rgb(239 238 234 / 0.45)" />
              <circle cx="14" cy={r.y} r="3" fill={on ? "#ff5a1f" : "rgb(239 238 234 / 0.2)"} className="transition-[fill] duration-300" />
              <path d={`M22 ${r.y} H28`} stroke="rgb(239 238 234 / 0.45)" strokeWidth="2" />
              <path d={d} stroke={dim} strokeWidth="3" strokeLinejoin="round" />
              <motion.path
                d={d}
                stroke={ok ? "#7ee08a" : "#ff5a1f"}
                strokeWidth="1.6"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: on ? 1 : 0 }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
              />
              {/* Data running back to the switch once the run tests good */}
              {ok && run && (
                <circle r="1.8" fill="#efeeea">
                  <animateMotion dur="1.4s" begin={`${i * 0.25}s`} repeatCount="indefinite" path={d} />
                  <animate attributeName="opacity" values="0;1;1;0" dur="1.4s" begin={`${i * 0.25}s`} repeatCount="indefinite" />
                </circle>
              )}
              <text x="30" y={r.y - 3} fontSize="5" fill="rgb(239 238 234 / 0.45)">
                C{i + 1}
              </text>
            </g>
          );
        })}
        {/* PoE switch */}
        <rect x="164" y="20" width="66" height="56" fill="#1c1a18" stroke="rgb(239 238 234 / 0.45)" />
        <text x="197" y="30" fontSize="5.5" textAnchor="middle" fill="rgb(239 238 234 / 0.55)">
          PoE SWITCH
        </text>
        {runs.map((r, i) => (
          <g key={i}>
            <rect x="168" y={34 + r.port * 12 - 4} width="10" height="8" fill="#0f0e0d" stroke="rgb(239 238 234 / 0.3)" />
            <motion.circle
              cx="184"
              cy={34 + r.port * 12}
              r="1.6"
              initial={false}
              animate={
                i < tested && run
                  ? { fill: "#7ee08a", opacity: [1, 0.3, 1] }
                  : { fill: i < pulled ? "#ff5a1f" : "rgb(239 238 234 / 0.2)", opacity: 1 }
              }
              transition={{ opacity: { duration: 0.5 + i * 0.15, repeat: Infinity } }}
            />
            <text x="190" y={34 + r.port * 12 + 2} fontSize="5" fill="rgb(239 238 234 / 0.5)">
              P{i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-1">
        {runs.map((r, i) => {
          const ok = i < tested;
          return (
            <span
              key={i}
              className={cn(
                "flex items-center justify-between px-2 py-1.5 text-[0.5625rem] ring-1 transition-colors duration-500",
                ok ? "bg-[#7ee08a]/10 text-paper ring-[#7ee08a]/35" : "bg-paper/[0.04] text-paper/50 ring-paper/10",
              )}
            >
              <span className="tabular-nums">
                C{i + 1} · {r.length} m
              </span>
              <span className={cn("font-bold tracking-[0.08em]", ok ? "text-[#7ee08a]" : "text-paper/30")}>
                {ok ? "PASS" : i < pulled ? "TEST" : "—"}
              </span>
            </span>
          );
        })}
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[0.625rem]">
        <span className="text-paper/60">Cat6 · labelled</span>
        <span className="text-paper tabular-nums">PoE {watts.toFixed(1)} / 120 W</span>
      </div>
    </Panel>
  );
}

/** Remote monitoring: the phone shows the live feed; a motion alert drops in and opens the camera. */
function RemoteWidget({ run }: { run: boolean }) {
  // 0 live · 1 alert arrives · 2 opened on the camera · 3 back to live
  const phase = usePhase(4, 1600, run, 0);
  const alerting = phase === 1;
  const opened = phase === 2;
  const [ping, setPing] = useState(14);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setPing(10 + Math.floor(Math.random() * 12)), 1100);
    return () => window.clearInterval(id);
  }, [run]);
  const users = [
    { name: "Owner", initial: "O", on: true },
    { name: "Family", initial: "F", on: true },
    { name: "Guard", initial: "G", on: phase !== 3 },
  ];
  return (
    <Panel label="Remote viewing">
      <div className="flex gap-3">
        {/* Phone */}
        <div className="relative h-[10.5rem] w-[6.25rem] shrink-0 overflow-hidden rounded-[0.9rem] bg-[#0b0a09] p-1 ring-1 ring-paper/25">
          <span className="absolute top-1.5 left-1/2 z-20 h-1 w-6 -translate-x-1/2 rounded-full bg-paper/20" />
          <div className="relative flex h-full flex-col overflow-hidden rounded-[0.65rem] bg-char-2">
            <div className="flex items-center justify-between px-2 pt-3 pb-1 text-[0.4375rem] text-paper/50">
              <span>My Cameras</span>
              <span className="tabular-nums">4G</span>
            </div>
            {/* Main feed */}
            <motion.div
              className="relative mx-1 aspect-video overflow-hidden bg-[radial-gradient(80%_90%_at_40%_40%,#3a2116,#100f0e)]"
              animate={{ boxShadow: opened ? "0 0 0 1.5px #ff5a1f" : "0 0 0 1px rgb(239 238 234 / 0.1)" }}
            >
              {run && (
                <motion.span
                  className="absolute inset-x-0 h-px bg-paper/30"
                  animate={{ top: ["0%", "100%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              )}
              <span className="absolute top-0.5 left-0.5 flex items-center gap-0.5 bg-red-600 px-0.5 text-[0.375rem] font-bold text-paper">
                LIVE
              </span>
              <span className="absolute bottom-0.5 left-0.5 text-[0.375rem] text-paper/70">
                {opened ? "Front gate" : "Driveway"}
              </span>
              {opened && (
                <motion.span
                  initial={{ opacity: 0, scale: 1.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-[30%] left-[45%] size-3.5 border border-ember"
                />
              )}
            </motion.div>
            {/* Camera thumbnails */}
            <div className="mx-1 mt-1 grid grid-cols-2 gap-0.5">
              {["Gate", "Lobby", "Yard", "Store"].map((c, i) => (
                <span
                  key={c}
                  className={cn(
                    "relative aspect-video bg-[radial-gradient(80%_80%_at_50%_50%,#2a2724,#0e0d0c)] ring-1",
                    opened && i === 0 ? "ring-ember" : "ring-paper/10",
                  )}
                >
                  <span className="absolute bottom-0 left-0.5 text-[0.3125rem] text-paper/60">{c}</span>
                </span>
              ))}
            </div>
            <div className="mx-1 mt-auto mb-1.5 flex gap-0.5">
              {["Live", "Playback"].map((t, i) => (
                <span
                  key={t}
                  className={cn(
                    "flex-1 py-0.5 text-center text-[0.375rem] font-semibold uppercase",
                    i === 0 ? "bg-ember text-char" : "bg-paper/10 text-paper/50",
                  )}
                >
                  {t}
                </span>
              ))}
            </div>
            {/* Push notification */}
            <motion.div
              className="absolute inset-x-1 top-1 z-10 flex items-center gap-1 rounded-md bg-paper px-1.5 py-1 text-char shadow-lg"
              initial={false}
              animate={{ y: alerting ? 0 : -40, opacity: alerting ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              <span className="grid size-3 shrink-0 place-items-center rounded-sm bg-ember text-[0.375rem] font-bold text-char">!</span>
              <span className="grid leading-tight">
                <span className="text-[0.4375rem] font-bold">Motion detected</span>
                <span className="text-[0.375rem] text-char/60">Front gate · now</span>
              </span>
            </motion.div>
          </div>
        </div>
        {/* Who can watch, and the link to the site */}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="text-[0.5625rem] tracking-[0.14em] text-paper/50 uppercase">Access</span>
          {users.map((u) => (
            <span key={u.name} className="flex items-center gap-2 text-[0.625rem] text-paper/75">
              <span className="relative grid size-5 place-items-center bg-paper/10 text-[0.5625rem] font-semibold text-paper ring-1 ring-paper/15">
                {u.initial}
                <span
                  className={cn(
                    "absolute -right-0.5 -bottom-0.5 size-1.5 rounded-full ring-1 ring-char transition-colors duration-500",
                    u.on ? "bg-[#7ee08a]" : "bg-paper/25",
                  )}
                />
              </span>
              {u.name}
            </span>
          ))}
          <div className="mt-auto grid gap-1 bg-paper/[0.04] p-2 ring-1 ring-paper/10">
            <span className="flex items-center justify-between text-[0.5625rem] text-paper/60">
              Link <span className="font-semibold text-paper tabular-nums">{ping} ms</span>
            </span>
            <span className="flex items-center justify-between text-[0.5625rem] text-paper/60">
              Alerts <span className={cn("font-semibold", alerting || opened ? "text-ember" : "text-paper")}>{alerting || opened ? "1 new" : "On"}</span>
            </span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

export const electricalWidgets: Record<string, (p: { run: boolean }) => React.ReactNode> = {
  "ip-camera-installation": IpCameraWidget,
  "hd-cctv-systems": HdCctvWidget,
  "nvr-dvr-installation": NvrWidget,
  "camera-cabling-networking": CablingWidget,
  "remote-monitoring-setup": RemoteWidget,
  "residential-plumbing": ResidentialPlumbingWidget,
  "villa-bungalow-plumbing": VillaPlumbingWidget,
  "commercial-plumbing": CommercialPlumbingWidget,
  "water-pipelines": WaterPipelinesWidget,
  "drainage-sanitary": DrainageWidget,
  "electrical-contracting": ElectricalWidget,
  "individual-houses": HouseWidget,
  "villas-bungalows": VillaWidget,
  "residential-apartments": ApartmentWidget,
  "commercial-buildings": CommercialWidget,
  "warehouses-industrial": IndustrialWidget,
  "plumbing-contracting": PlumbingWidget,
  "cctv-surveillance": CctvWidget,
  "networking-it-infrastructure": NetworkWidget,
  ...networkWidgets,
};
