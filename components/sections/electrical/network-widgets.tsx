"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { BatteryCharging, Check, Fan, Thermometer, Wifi, Zap } from "lucide-react";
import { Panel, usePhase } from "@/components/sections/services/service-widgets";
import { cn } from "@/lib/utils";

const ember = "#ff5a1f";
const green = "#7ee08a";
const blue = "#5aa9ff";
const dim = "rgb(239 238 234 / 0.14)";
const faint = "rgb(239 238 234 / 0.45)";
const line = "rgb(239 238 234 / 0.35)";
const box = "#1c1a18";

/** A dim chip that lights ember once its step is done. */
function Chip({ on, tone = "ember", children }: { on: boolean; tone?: "ember" | "green"; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-1.5 py-1 text-[0.5625rem] font-bold tracking-[0.12em] uppercase transition-colors duration-500",
        on ? (tone === "green" ? "bg-[#7ee08a] text-char" : "bg-ember text-char") : "bg-paper/10 text-paper/50",
      )}
    >
      {children}
    </span>
  );
}

/** A small value tile: the figure on top, what it measures under it. */
function Stat({ value, label, hot }: { value: React.ReactNode; label: string; hot?: boolean }) {
  return (
    <div className="bg-paper/[0.04] px-2 py-1.5 ring-1 ring-paper/10">
      <span className={cn("block text-[0.6875rem] font-semibold tabular-nums transition-colors", hot ? "text-ember" : "text-paper")}>
        {value}
      </span>
      <span className="text-[0.5rem] tracking-[0.04em] text-paper/55">{label}</span>
    </div>
  );
}

/* ------------------------------------------------------------------
   LAN & data cabling: a certifier maps all eight wires, then measures
------------------------------------------------------------------- */

/** T568B: pin → pair colour, and whether it is the striped wire of the pair. */
const pairColours = ["#ff8a3d", green, blue, "#b98a5e"];
const t568b = [
  [0, true],
  [0, false],
  [1, true],
  [2, false],
  [2, true],
  [1, false],
  [3, true],
  [3, false],
] as const;

function LanCablingWidget({ run }: { run: boolean }) {
  // 0 idle · 1-8 wires mapped · 9-10 measuring · 11 certified
  const phase = usePhase(13, 380, run, 12);
  const mapped = Math.min(phase, 8);
  const measuring = phase >= 9 && phase < 11;
  const passed = phase >= 11;
  const bundle = "M30 48 H206";
  return (
    <Panel label="Cable certifier · Cat6A">
      <div className="bg-paper/[0.04] px-1.5 pt-1 ring-1 ring-paper/10">
        <svg viewBox="0 0 236 92" className="w-full" fill="none" aria-hidden>
          <text x="6" y="7" fontSize="5" fill={faint}>
            DESK 14 · END A
          </text>
          <text x="230" y="7" fontSize="5" textAnchor="end" fill={faint}>
            PATCH 14 · END B
          </text>
          {t568b.map(([pair, striped], i) => {
            const y = 15 + i * 9.6;
            const d = `M30 ${y} C 78 ${y}, 90 48, 118 48 S 158 ${y}, 206 ${y}`;
            const on = i < mapped;
            const colour = pairColours[pair];
            return (
              <g key={i}>
                <text x="8" y={y + 1.8} fontSize="5" textAnchor="middle" fill={faint}>
                  {i + 1}
                </text>
                <text x="228" y={y + 1.8} fontSize="5" textAnchor="middle" fill={faint}>
                  {i + 1}
                </text>
                <path d={d} stroke={dim} strokeWidth="2.4" />
                <motion.path
                  d={d}
                  stroke={colour}
                  strokeWidth="1.6"
                  initial={false}
                  animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                  transition={{ duration: 0.34, ease: "easeInOut" }}
                />
                {striped && (
                  <path
                    d={d}
                    stroke="#efeeea"
                    strokeWidth="1.6"
                    strokeDasharray="2 3"
                    className="transition-opacity duration-300"
                    style={{ opacity: on ? 0.75 : 0 }}
                  />
                )}
                {[14, 208].map((x) => (
                  <rect
                    key={x}
                    x={x}
                    y={y - 3}
                    width="14"
                    height="6"
                    fill={box}
                    stroke={on ? colour : line}
                    className="transition-[stroke] duration-300"
                  />
                ))}
              </g>
            );
          })}
          {/* The test signal running down the finished cable */}
          {measuring && run &&
            [0, 1, 2].map((k) => (
              <circle key={k} r="2" fill="#efeeea">
                <animateMotion dur="0.9s" begin={`${k * 0.3}s`} repeatCount="indefinite" path={bundle} />
                <animate attributeName="opacity" values="0;1;1;0" dur="0.9s" begin={`${k * 0.3}s`} repeatCount="indefinite" />
              </circle>
            ))}
        </svg>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1">
        <Stat value={`${mapped}/8`} label="Wire map" hot={mapped === 8} />
        <Stat value={phase >= 10 ? "46.2 m" : "—"} label="Length" />
        <Stat value={passed ? "+4.8 dB" : "—"} label="NEXT margin" />
      </div>
      <div className="mt-2.5 flex items-center justify-between">
        <Chip on={passed} tone="green">
          <Check className="size-2.5" strokeWidth={3} aria-hidden /> {passed ? "Certified" : measuring ? "Measuring" : "Mapping"}
        </Chip>
        <span className="text-[0.5625rem] text-paper/55">Label D-14 · 500 MHz</span>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------
   Network rack: the rack fills unit by unit, then powers and cools
------------------------------------------------------------------- */

type UnitKind = "patch" | "manager" | "switch" | "router" | "shelf" | "pdu" | "fan";
const rackUnits: { kind: UnitKind; name: string; watts: number }[] = [
  { kind: "patch", name: "Patch panel", watts: 0 },
  { kind: "manager", name: "Cable manager", watts: 0 },
  { kind: "switch", name: "PoE switch", watts: 180 },
  { kind: "manager", name: "Cable manager", watts: 0 },
  { kind: "router", name: "Firewall", watts: 35 },
  { kind: "shelf", name: "Shelf · NVR", watts: 40 },
  { kind: "pdu", name: "Rack PDU", watts: 0 },
  { kind: "fan", name: "Fan tray", watts: 22 },
];

function UnitFace({ kind, live }: { kind: UnitKind; live: boolean }) {
  switch (kind) {
    case "patch":
      return (
        <span className="flex flex-1 gap-[2px]">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="h-1.5 flex-1 bg-char ring-1 ring-paper/25" />
          ))}
        </span>
      );
    case "manager":
      return (
        <span className="flex flex-1 justify-between px-1">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="h-1 w-2 rounded-full ring-1 ring-paper/30" />
          ))}
        </span>
      );
    case "switch":
      return (
        <span className="flex flex-1 gap-[2px]">
          {Array.from({ length: 12 }, (_, i) => (
            <motion.span
              key={i}
              className="h-1.5 flex-1 bg-[#7ee08a]"
              animate={live ? { opacity: [1, 0.25, 1] } : { opacity: 0.25 }}
              transition={live ? { duration: 0.35 + (i % 4) * 0.18, repeat: Infinity } : { duration: 0.3 }}
            />
          ))}
        </span>
      );
    case "router":
      return (
        <span className="flex flex-1 items-center gap-1">
          <span className="text-[0.375rem] font-bold text-paper/60">FW</span>
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="size-1 rounded-full bg-ember"
              animate={live ? { opacity: [1, 0.2, 1] } : { opacity: 0.4 }}
              transition={live ? { duration: 0.6 + i * 0.3, repeat: Infinity } : { duration: 0.3 }}
            />
          ))}
          <span className="ml-auto h-1.5 w-5 bg-char ring-1 ring-paper/25" />
        </span>
      );
    case "shelf":
      return (
        <span className="flex flex-1 items-center gap-1">
          <span className="flex h-2 w-9 items-center justify-end bg-char pr-0.5 ring-1 ring-paper/25">
            <span className="size-[3px] rounded-full bg-[#7ee08a]" />
          </span>
          <span className="text-[0.375rem] text-paper/50">NVR</span>
        </span>
      );
    case "pdu":
      return (
        <span className="flex flex-1 items-center gap-[3px]">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={cn("h-1.5 flex-1 transition-colors duration-500", live ? "bg-ember/80" : "bg-paper/20")} />
          ))}
        </span>
      );
    case "fan":
      return (
        <span className="flex flex-1 justify-around">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="grid text-paper/60"
              animate={live ? { rotate: 360 } : { rotate: 0 }}
              transition={live ? { duration: 0.8, repeat: Infinity, ease: "linear" } : { duration: 0 }}
            >
              <Fan className="size-2.5" aria-hidden />
            </motion.span>
          ))}
        </span>
      );
  }
}

function NetworkRackWidget({ run }: { run: boolean }) {
  const n = rackUnits.length;
  // 0 empty · 1-8 units mounted · then powered and held
  const phase = usePhase(n + 5, 520, run, n + 4);
  const mounted = Math.min(phase, n);
  const powered = phase > n;
  const watts = powered ? rackUnits.reduce((w, u) => w + u.watts, 0) : 0;
  const current = rackUnits[Math.max(0, mounted - 1)];
  return (
    <Panel label="Rack build · 12U wall-mount">
      <div className="flex gap-2.5">
        <div className="relative flex-1 bg-[#0f0e0d] px-1.5 py-1.5 ring-1 ring-paper/20">
          <span className="absolute inset-y-1 left-[1.15rem] w-px bg-paper/10" />
          <div className="grid gap-[3px]">
            {rackUnits.map((u, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="w-2.5 text-right text-[0.375rem] text-paper/30 tabular-nums">{n - i}</span>
                <div className="relative h-3.5 flex-1 overflow-hidden ring-1 ring-paper/[0.07]">
                  <motion.div
                    initial={false}
                    animate={i < mounted ? { x: 0, opacity: 1 } : { x: 28, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                    className="absolute inset-0 flex items-center bg-char-3 px-1 ring-1 ring-paper/20"
                  >
                    <UnitFace kind={u.kind} live={powered && run} />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-[5.5rem] shrink-0 flex-col gap-1.5">
          <span className="text-[0.5rem] tracking-[0.14em] text-paper/50 uppercase">Mounting</span>
          <motion.span
            key={mounted}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[0.625rem] leading-tight font-semibold text-paper"
          >
            {mounted === 0 ? "Rails & earthing" : current.name}
          </motion.span>
          <span className="block h-1 overflow-hidden rounded-full bg-paper/10">
            <motion.span
              className="block h-full origin-left rounded-full bg-ember"
              animate={{ scaleX: mounted / n }}
              transition={{ duration: 0.4 }}
            />
          </span>
          <div className="mt-auto grid gap-1">
            <Stat value={`${watts} W`} label="PDU load" hot={powered} />
            <Stat value={powered ? "27 °C" : "—"} label="Rack temp" />
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on={mounted === n}>Dressed</Chip>
        <Chip on={powered}>
          <Zap className="size-2.5" strokeWidth={3} aria-hidden /> Powered
        </Chip>
        <Chip on={powered} tone="green">
          <Check className="size-2.5" strokeWidth={3} aria-hidden /> Earthed
        </Chip>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------
   Patch panel & switch: cords patched by VLAN, then each port traced
------------------------------------------------------------------- */

const vlans = [
  { name: "Data", id: 10, colour: ember },
  { name: "Voice", id: 20, colour: blue },
  { name: "CCTV", id: 30, colour: green },
];
const cords = [
  { from: 0, to: 0, vlan: 0, label: "Desk 01" },
  { from: 1, to: 2, vlan: 0, label: "Desk 02" },
  { from: 2, to: 1, vlan: 1, label: "Phone 02" },
  { from: 3, to: 4, vlan: 0, label: "Desk 03" },
  { from: 4, to: 3, vlan: 2, label: "Camera 01" },
  { from: 5, to: 6, vlan: 1, label: "Phone 05" },
  { from: 6, to: 5, vlan: 0, label: "Desk 06" },
  { from: 7, to: 7, vlan: 2, label: "Camera 02" },
];

function PatchSwitchWidget({ run }: { run: boolean }) {
  // 0-7 patching one cord each · 8-15 tracing each port in turn
  const phase = usePhase(17, 460, run, 13);
  const patched = Math.min(phase, cords.length);
  const tracing = phase >= 8 ? (phase - 8) % cords.length : -1;
  const traced = tracing >= 0 ? cords[tracing] : null;
  const x = (i: number) => 24 + i * 26.5;
  return (
    <Panel label="Patching · 24-port PoE">
      <svg viewBox="0 0 236 94" className="w-full" fill="none" aria-hidden>
        {/* Patch panel */}
        <rect x="6" y="4" width="224" height="20" fill={box} stroke={line} />
        <text x="10" y="10" fontSize="4.5" fill={faint}>
          PATCH PANEL
        </text>
        {/* Switch */}
        <rect x="6" y="68" width="224" height="22" fill={box} stroke={line} />
        <text x="10" y="88" fontSize="4.5" fill={faint}>
          SWITCH · PoE
        </text>
        {cords.map((c, i) => {
          const on = i < patched;
          const hot = traced === c;
          const colour = vlans[c.vlan].colour;
          const d = `M${x(c.from)} 19 C ${x(c.from)} 46, ${x(c.to)} 44, ${x(c.to)} 72`;
          return (
            <g key={i}>
              <motion.path
                d={d}
                stroke={colour}
                strokeLinecap="round"
                initial={false}
                animate={{
                  pathLength: on ? 1 : 0,
                  opacity: on ? (tracing < 0 || hot ? 1 : 0.35) : 0,
                  strokeWidth: hot ? 2.6 : 1.6,
                }}
                transition={{ pathLength: { duration: 0.4, ease: "easeInOut" }, opacity: { duration: 0.3 }, strokeWidth: { duration: 0.3 } }}
              />
              {hot && run && (
                <circle r="1.8" fill="#efeeea">
                  <animateMotion dur="0.8s" repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          );
        })}
        {Array.from({ length: 8 }, (_, i) => {
          const panelOn = cords.some((c, k) => k < patched && c.from === i);
          const switchCord = cords.find((c, k) => k < patched && c.to === i);
          return (
            <g key={i}>
              <rect x={x(i) - 5} y="13" width="10" height="7" fill="#0f0e0d" stroke={panelOn ? "rgb(239 238 234 / 0.6)" : line} />
              <text x={x(i)} y="29" fontSize="4" textAnchor="middle" fill={faint}>
                {String(i + 1).padStart(2, "0")}
              </text>
              <rect x={x(i) - 5} y="71" width="10" height="7" fill="#0f0e0d" stroke={switchCord ? "rgb(239 238 234 / 0.6)" : line} />
              <motion.circle
                cx={x(i) - 2.5}
                cy="81.5"
                r="1.2"
                initial={false}
                animate={
                  switchCord && run
                    ? { fill: green, opacity: [1, 0.25, 1] }
                    : { fill: switchCord ? green : "rgb(239 238 234 / 0.2)", opacity: 1 }
                }
                transition={{ opacity: { duration: 0.4 + (i % 3) * 0.2, repeat: Infinity } }}
              />
              <circle cx={x(i) + 2.5} cy="81.5" r="1.2" fill={switchCord ? vlans[switchCord.vlan].colour : "rgb(239 238 234 / 0.2)"} />
            </g>
          );
        })}
      </svg>
      {/* Port map */}
      <div className="mt-2 flex h-8 items-center justify-between bg-paper/[0.04] px-2.5 ring-1 ring-paper/10">
        {traced ? (
          <motion.span
            key={tracing}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex w-full items-center justify-between text-[0.5625rem]"
          >
            <span className="font-semibold text-paper tabular-nums">
              P{String(traced.from + 1).padStart(2, "0")} → Gi0/{traced.to + 1}
            </span>
            <span className="text-paper/60">{traced.label}</span>
            <span className="font-bold tracking-[0.08em]" style={{ color: vlans[traced.vlan].colour }}>
              VLAN {vlans[traced.vlan].id}
            </span>
          </motion.span>
        ) : (
          <span className="text-[0.5625rem] text-paper/55 tabular-nums">Patching cords {patched}/8…</span>
        )}
      </div>
      <div className="mt-2 flex items-center gap-3 text-[0.5rem] text-paper/55">
        {vlans.map((v, i) => (
          <span key={v.name} className="flex items-center gap-1">
            <span className="h-1 w-2.5" style={{ background: v.colour }} />
            {v.name} · {cords.filter((c, k) => k < patched && c.vlan === i).length}
          </span>
        ))}
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------
   Wi-Fi: coverage across the floor; a laptop roams between APs
------------------------------------------------------------------- */

const aps = [
  { x: 60, y: 30 },
  { x: 176, y: 30 },
  { x: 118, y: 86 },
];
const roamStops = [
  { x: 34, y: 46, rssi: -47, speed: 642, room: "Office" },
  { x: 204, y: 48, rssi: -51, speed: 588, room: "Meeting" },
  { x: 156, y: 96, rssi: -44, speed: 701, room: "Café" },
];

function WifiWidget({ run }: { run: boolean }) {
  const phase = usePhase(3, 2000, run, 0);
  const stop = roamStops[phase];
  const ap = aps[phase];
  const [clients, setClients] = useState(38);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setClients(34 + Math.floor(Math.random() * 9)), 1500);
    return () => window.clearInterval(id);
  }, [run]);
  return (
    <Panel label="Wi-Fi coverage · 5 GHz">
      <div className="overflow-hidden bg-paper/[0.03] ring-1 ring-paper/10">
        <svg viewBox="0 0 236 112" className="w-full" fill="none" aria-hidden>
          <defs>
            <radialGradient id="wifi-cover">
              <stop offset="0%" stopColor={ember} stopOpacity="0.38" />
              <stop offset="100%" stopColor={ember} stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Coverage */}
          {aps.map((a, i) => (
            <g key={i}>
              <circle cx={a.x} cy={a.y} r="50" fill="url(#wifi-cover)" />
              {run && (
                <motion.circle
                  cx={a.x}
                  cy={a.y}
                  stroke={ember}
                  strokeWidth="0.8"
                  initial={{ r: 6, opacity: 0.7 }}
                  animate={{ r: [6, 46], opacity: [0.7, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: i * 0.6 }}
                />
              )}
            </g>
          ))}
          {/* Floor plan */}
          <rect x="4" y="4" width="228" height="104" stroke={line} />
          <path d="M118 4 V22 M118 36 V60 M4 60 H50 M70 60 H166 M186 60 H232" stroke={line} />
          {[
            ["Office", 10, 13],
            ["Meeting", 124, 13],
            ["Lobby", 10, 70],
            ["Café", 124, 70],
          ].map(([t, tx, ty]) => (
            <text key={t} x={tx} y={ty} fontSize="5" fill={faint}>
              {t}
            </text>
          ))}
          {/* Link from the laptop to its AP */}
          <motion.line
            initial={false}
            animate={{ x1: stop.x, y1: stop.y, x2: ap.x, y2: ap.y }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            stroke="#efeeea"
            strokeWidth="0.9"
            strokeDasharray="2 2"
          />
          {/* Access points */}
          {aps.map((a, i) => (
            <g key={i}>
              <circle
                cx={a.x}
                cy={a.y}
                r="5"
                fill={i === phase ? ember : box}
                stroke={i === phase ? ember : "rgb(239 238 234 / 0.6)"}
                className="transition-[fill,stroke] duration-500"
              />
              <circle cx={a.x} cy={a.y} r="1.5" fill={i === phase ? "#1c1a18" : ember} />
              <text x={a.x} y={a.y - 8} fontSize="4.5" textAnchor="middle" fill={faint}>
                AP-0{i + 1}
              </text>
            </g>
          ))}
          {/* The laptop */}
          <motion.g initial={false} animate={{ x: stop.x, y: stop.y }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
            <rect x="-5" y="-3.5" width="10" height="6.5" rx="0.8" fill="#efeeea" />
            <rect x="-6.5" y="3" width="13" height="1.4" fill="#efeeea" opacity="0.7" />
          </motion.g>
        </svg>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1">
        <Stat value={`${stop.rssi} dBm`} label={`AP-0${phase + 1} · ${stop.room}`} />
        <Stat value={`${stop.speed} Mbps`} label="Speed test" hot />
        <Stat value={clients} label="Clients" />
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on>
          <Wifi className="size-2.5" strokeWidth={3} aria-hidden /> Roaming
        </Chip>
        <Chip on>WPA3</Chip>
        <Chip on tone="green">Guest isolated</Chip>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------
   Fiber: light crosses between buildings, the OTDR trace draws
------------------------------------------------------------------- */

const splices = [62, 106, 150];

function FiberWidget({ run }: { run: boolean }) {
  // 0 launch · 1-5 trace draws · 6 passed
  const phase = usePhase(8, 620, run, 7);
  const drawn = Math.min(phase, 5) / 5;
  const passed = phase >= 6;
  const tx = "M46 18 H190";
  const rx = "M190 26 H46";
  const trace = "M8 52 L10 6 L14 12 L62 18 V22 L106 27 V30 L150 35 V38 L194 43 L196 14 L200 52 L228 52";
  return (
    <Panel label="Fiber link · single-mode">
      {/* The link between two buildings */}
      <svg viewBox="0 0 236 44" className="w-full" fill="none" aria-hidden>
        {[
          [4, "BLDG A"],
          [190, "BLDG B"],
        ].map(([bx, t]) => (
          <g key={t}>
            <rect x={bx as number} y="6" width="42" height="32" fill={box} stroke={line} />
            <text x={(bx as number) + 21} y="42.5" fontSize="4.5" textAnchor="middle" fill={faint}>
              {t}
            </text>
            <rect x={(bx as number) + 8} y="13" width="26" height="18" fill="#0f0e0d" stroke="rgb(239 238 234 / 0.25)" />
            <text x={(bx as number) + 21} y="24" fontSize="4.5" textAnchor="middle" fill={faint}>
              LIU
            </text>
          </g>
        ))}
        <path d="M46 34 H190" stroke={dim} strokeDasharray="3 3" />
        <text x="118" y="40" fontSize="4" textAnchor="middle" fill={faint}>
          armoured · duct
        </text>
        {[tx, rx].map((d) => (
          <path key={d} d={d} stroke="#40e0d0" strokeOpacity="0.35" strokeWidth="1.4" />
        ))}
        {splices.map((sx) => (
          <rect key={sx} x={sx - 3} y="16" width="6" height="12" fill={box} stroke="rgb(239 238 234 / 0.5)" />
        ))}
        {run &&
          [0, 1, 2].map((k) => (
            <g key={k}>
              <circle r="1.8" fill="#40e0d0">
                <animateMotion dur="1.1s" begin={`${k * 0.37}s`} repeatCount="indefinite" path={tx} />
              </circle>
              <circle r="1.8" fill={ember}>
                <animateMotion dur="1.1s" begin={`${k * 0.37 + 0.18}s`} repeatCount="indefinite" path={rx} />
              </circle>
            </g>
          ))}
      </svg>
      {/* OTDR trace */}
      <div className="mt-2 bg-[#0f0e0d] px-1.5 pt-1 ring-1 ring-paper/15">
        <div className="flex items-center justify-between text-[0.4375rem] tracking-[0.14em] text-paper/45 uppercase">
          <span>OTDR · 1310 nm</span>
          <span className="tabular-nums">{(drawn * 1.24).toFixed(2)} km</span>
        </div>
        <svg viewBox="0 0 236 58" className="w-full" fill="none" aria-hidden>
          {[14, 28, 42].map((gy) => (
            <path key={gy} d={`M4 ${gy} H232`} stroke="rgb(239 238 234 / 0.06)" />
          ))}
          {splices.map((sx, i) => (
            <g key={sx}>
              <path d={`M${sx} 4 V54`} stroke="rgb(239 238 234 / 0.12)" strokeDasharray="1.5 2" />
              <text x={sx + 2} y="9" fontSize="4" fill={faint}>
                S{i + 1}
              </text>
            </g>
          ))}
          <motion.path
            d={trace}
            stroke={passed ? green : ember}
            strokeWidth="1.3"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: drawn }}
            transition={{ duration: phase === 0 ? 0 : 0.6, ease: "linear" }}
            className="transition-[stroke] duration-500"
          />
        </svg>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1">
        <Stat value={passed ? "0.82 dB" : "—"} label="Link loss" />
        <Stat value={passed ? "0.04 dB" : "—"} label="Avg splice" />
        <Stat value="10 Gbps" label="Capacity" hot />
      </div>
      <div className="mt-2.5 flex items-center justify-between">
        <Chip on={passed} tone="green">
          <Check className="size-2.5" strokeWidth={3} aria-hidden /> {passed ? "OTDR pass" : "Testing"}
        </Chip>
        <span className="text-[0.5625rem] text-paper/55">12 cores · LC/UPC</span>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------
   Server room: cold air in, hot air out; the UPS carries a power cut
------------------------------------------------------------------- */

const sources = ["Mains", "UPS", "Generator"] as const;

function ServerRoomWidget({ run }: { run: boolean }) {
  // 0-3 on mains · 4-5 mains lost, on UPS · 6 generator · 7 mains back
  const phase = usePhase(8, 1000, run, 0);
  const source = phase >= 4 && phase <= 5 ? 1 : phase === 6 ? 2 : 0;
  const battery = [100, 100, 100, 100, 97, 93, 94, 98][phase];
  const status = [
    "All systems normal",
    "All systems normal",
    "All systems normal",
    "All systems normal",
    "Mains lost · UPS in 0 ms",
    "On battery · 18 min left",
    "Generator online",
    "Mains restored · charging",
  ][phase];
  const [temp, setTemp] = useState(22.4);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setTemp(+(21.8 + Math.random() * 1.1).toFixed(1)), 1300);
    return () => window.clearInterval(id);
  }, [run]);
  const racks = [36, 98, 160];
  return (
    <Panel label="Server room · live">
      <svg viewBox="0 0 236 84" className="w-full" fill="none" aria-hidden>
        {/* Raised floor with perforated tiles */}
        <rect x="4" y="68" width="228" height="12" fill={box} stroke={line} />
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M${12 + i * 16} 72 h8`} stroke="rgb(90 169 255 / 0.45)" strokeDasharray="1 1.5" />
        ))}
        {/* Cold air up through the floor, hot air out over the racks */}
        {[22, 84, 146, 208].map((ax) => (
          <motion.path
            key={ax}
            d={`M${ax} 68 V22`}
            stroke={blue}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="3 6"
            strokeOpacity="0.7"
            animate={run ? { strokeDashoffset: [0, 18] } : undefined}
            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          />
        ))}
        {racks.map((rx) => (
          <motion.path
            key={rx}
            d={`M${rx + 20} 12 C ${rx + 20} 6, ${rx + 28} 4, ${rx + 32} 2`}
            stroke={ember}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="3 4"
            strokeOpacity="0.8"
            animate={run ? { strokeDashoffset: [0, -14] } : undefined}
            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          />
        ))}
        {racks.map((rx, r) => (
          <g key={rx}>
            <rect x={rx} y="14" width="40" height="54" fill="#0f0e0d" stroke="rgb(239 238 234 / 0.5)" />
            {Array.from({ length: 7 }, (_, u) => (
              <g key={u}>
                <rect x={rx + 4} y={18 + u * 7} width="32" height="5" fill={box} stroke="rgb(239 238 234 / 0.18)" />
                <motion.circle
                  cx={rx + 32}
                  cy={20.5 + u * 7}
                  r="0.9"
                  fill={(u + r) % 3 === 0 ? ember : green}
                  animate={run ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
                  transition={{ duration: 0.5 + ((u * 3 + r) % 5) * 0.17, repeat: Infinity }}
                />
              </g>
            ))}
          </g>
        ))}
      </svg>
      <div className="mt-2 grid grid-cols-3 gap-1">
        <Stat value={`${temp.toFixed(1)} °C`} label="Cold aisle" />
        <Stat value="45 %" label="Humidity" />
        <Stat value="4.2 kW" label="IT load" />
      </div>
      {/* Power chain */}
      <div className="mt-2.5 grid grid-cols-3 gap-1">
        {sources.map((s, i) => {
          const active = i === source;
          return (
            <span
              key={s}
              className={cn(
                "relative flex items-center justify-center gap-1 py-1.5 text-[0.5625rem] font-semibold tracking-[0.06em] uppercase transition-colors duration-500",
                active ? "text-char" : "text-paper/50 ring-1 ring-paper/10",
              )}
            >
              {active && (
                <motion.span
                  layoutId="server-power"
                  className="absolute inset-0 -z-10 bg-ember"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {i === 1 ? <BatteryCharging className="size-2.5" aria-hidden /> : <Zap className="size-2.5" aria-hidden />}
              {s}
            </span>
          );
        })}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="block h-1.5 flex-1 overflow-hidden rounded-full bg-paper/10">
          <motion.span
            className={cn("block h-full origin-left rounded-full", source === 1 ? "bg-ember" : "bg-[#7ee08a]")}
            animate={{ scaleX: battery / 100 }}
            transition={{ duration: 0.8 }}
          />
        </span>
        <span className="text-[0.5625rem] text-paper tabular-nums">UPS {battery}%</span>
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-[0.5625rem]">
        <Thermometer className="size-3 text-ember" aria-hidden />
        <motion.span key={status} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={cn(source === 0 ? "text-paper/65" : "font-semibold text-ember")}>
          {status}
        </motion.span>
      </div>
    </Panel>
  );
}

export const networkWidgets: Record<string, (p: { run: boolean }) => React.ReactNode> = {
  "lan-data-cabling": LanCablingWidget,
  "network-rack-installation": NetworkRackWidget,
  "patch-panel-switch-installation": PatchSwitchWidget,
  "wifi-network-installation": WifiWidget,
  "fiber-optic-cabling": FiberWidget,
  "server-room-infrastructure": ServerRoomWidget,
};
