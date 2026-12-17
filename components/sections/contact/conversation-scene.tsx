"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, Mail, Phone, Send } from "lucide-react";
import { useCalm } from "@/components/motion/use-calm";
import { useStageScale } from "@/components/motion/use-stage-scale";
import { LogoMark } from "@/components/layout/logo";
import { LocalTime } from "@/components/layout/local-time";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const W = 800;
const H = 500;

type Line = { from: "client" | "us"; text: string; booking?: boolean };

const script: Line[] = [
  { from: "client", text: "Hi! We're launching a new brand and need a website that actually sells." },
  { from: "us", text: "Love that. What would success look like six months from now?" },
  { from: "client", text: "More enquiries from Google and Instagram." },
  { from: "us", text: "Then let's plan the website, SEO and social together.", booking: true },
];

const TYPE = 1200;
const GAP = 1100;
const HOLD = 4200;

/** Where the paper planes take off; each flies a curve into the Chennai pin. */
const PIN = { x: 600, y: 268 };
const flights = [
  { from: [800, 70], bend: [720, 90] },
  { from: [800, 420], bend: [760, 330] },
  { from: [470, 0], bend: [600, 90] },
  { from: [760, 500], bend: [640, 440] },
].map(({ from, bend }) => `M${from[0]} ${from[1]} Q${bend[0]} ${bend[1]} ${PIN.x} ${PIN.y}`);

function Typing({ side }: { side: Line["from"] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      className={cn(
        "flex w-fit items-center gap-1 px-3.5 py-3",
        side === "us" ? "ml-auto bg-ember/90" : "border border-paper/10 bg-paper/[0.06]",
      )}
    >
      {[0, 1, 2].map((d) => (
        <motion.span
          key={d}
          className={cn("size-1.5 rounded-full", side === "us" ? "bg-char" : "bg-paper/60")}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.7, repeat: Infinity, delay: d * 0.14, ease: "easeInOut" }}
        />
      ))}
    </motion.div>
  );
}

function Bubble({ line }: { line: Line }) {
  const us = line.from === "us";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease }}
      className={cn("max-w-[80%]", us ? "ml-auto origin-bottom-right" : "origin-bottom-left")}
    >
      <p
        className={cn(
          "px-3.5 py-2.5 text-[12.5px] leading-[1.45]",
          us ? "bg-ember text-char" : "border border-paper/10 bg-paper/[0.06] text-paper/85",
        )}
      >
        {line.text}
      </p>
      {line.booking && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.5 }}
          className="mt-1.5 flex items-center gap-3 border border-ember/40 bg-char px-3 py-2.5"
        >
          <span className="grid size-8 shrink-0 place-items-center bg-ember/15 text-ember">
            <CalendarCheck className="size-4" strokeWidth={1.75} />
          </span>
          <span className="flex-1">
            <span className="block text-[11px] font-semibold text-paper">Discovery call</span>
            <span className="block text-[10px] text-paper/50">Tue · 11:00 IST · 30 min</span>
          </span>
          <span className="text-[8px] font-semibold tracking-[0.18em] text-ember uppercase">Booked</span>
        </motion.div>
      )}
    </motion.div>
  );
}

/**
 * Contact banner artwork: a conversation plays out in a chat window while
 * paper planes carry messages into a pulsing pin over Chennai. The talk ends
 * with a call booked, then starts over.
 */
export function ConversationScene() {
  const calm = useCalm();
  const { ref, scale } = useStageScale(W, H);
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState<Line["from"] | null>(null);

  useEffect(() => {
    if (calm) return;
    const timers: number[] = [];
    let t = 600;
    timers.push(window.setTimeout(() => setShown(0), 0));
    script.forEach((line, i) => {
      timers.push(window.setTimeout(() => setTyping(line.from), t));
      t += TYPE;
      timers.push(
        window.setTimeout(() => {
          setTyping(null);
          setShown(i + 1);
        }, t),
      );
      t += GAP;
    });
    timers.push(window.setTimeout(() => setRun((r) => r + 1), t + HOLD));
    return () => timers.forEach(clearTimeout);
  }, [run, calm]);

  const visible = calm ? script.length : shown;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="An animated conversation: a client describes their new brand, Wedigiting replies with a plan and a discovery call is booked, while messages fly in to Chennai."
      className="absolute inset-0 overflow-hidden bg-char-2"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_75%_55%,#26170e_0%,#1c1a18_55%,#121110_100%)]" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      </div>

      {/* ---------- Stage ---------- */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 origin-center"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {/* Dot field fading out from the pin */}
        <svg className="absolute inset-0" width={W} height={H}>
          <defs>
            <pattern id="cs-dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill="rgb(239 238 234 / 0.16)" />
            </pattern>
            <radialGradient id="cs-fade" cx={PIN.x} cy={PIN.y} r="420" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="cs-mask">
              <rect width={W} height={H} fill="url(#cs-fade)" />
            </mask>
          </defs>
          <rect width={W} height={H} fill="url(#cs-dots)" mask="url(#cs-mask)" />

          {/* Flight trails */}
          {flights.map((d, i) => (
            <motion.path
              key={`${run}-${i}`}
              d={d}
              fill="none"
              stroke="rgb(255 90 31 / 0.55)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              initial={{ pathLength: calm ? 1 : 0, opacity: calm ? 0.5 : 0 }}
              animate={calm ? { pathLength: 1, opacity: 0.5 } : { pathLength: [0, 1, 1], opacity: [0, 0.9, 0] }}
              transition={{ duration: 3.2, delay: 0.4 + i * 1.6, times: [0, 0.7, 1], ease: "easeInOut" }}
            />
          ))}
        </svg>

        {/* Paper planes riding the trails */}
        {!calm &&
          flights.map((d, i) => (
            <motion.span
              key={`${run}-p-${i}`}
              className="absolute top-0 left-0 text-ember"
              style={{ offsetPath: `path("${d}")`, offsetRotate: "auto 45deg" }}
              initial={{ offsetDistance: "0%", opacity: 0 }}
              animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.3, delay: 0.4 + i * 1.6, ease: "easeInOut" }}
            >
              <Send className="size-4 fill-ember/30" strokeWidth={1.75} />
            </motion.span>
          ))}

        {/* Chennai pin */}
        <div className="absolute" style={{ left: PIN.x, top: PIN.y }}>
          {[0, 1, 2].map((r) => (
            <span
              key={r}
              className="contact-sonar absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ember/50"
              style={{ animationDelay: `${r * 1.2}s` }}
            />
          ))}
          <span className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.35),transparent)]" />
          <span className="absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-char bg-ember shadow-[0_0_24px_rgb(255_90_31/0.9)]" />
          <div className="desk-drift absolute top-6 left-6 w-max border border-paper/12 bg-char/85 px-3 py-2 backdrop-blur-md">
            <p className="text-[8px] font-medium tracking-[0.2em] text-paper/45 uppercase">Studio</p>
            <p className="mt-0.5 text-[12px] font-semibold text-paper">Chennai, India</p>
            <p className="mt-0.5 text-[10px] text-ember">
              <LocalTime />
            </p>
          </div>
        </div>

        {/* New enquiry toast */}
        <motion.div
          key={`toast-${run}`}
          className="absolute top-[34px] right-[30px] flex w-[230px] items-center gap-3 border border-paper/12 bg-char/90 p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md"
          initial={calm ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
        >
          <span className="relative grid size-9 shrink-0 place-items-center bg-ember text-char">
            <Mail className="size-4" strokeWidth={1.9} />
            <span className="absolute -top-1 -right-1 size-2.5 rounded-full border-2 border-char bg-paper" />
          </span>
          <span className="flex-1">
            <span className="block text-[11px] font-semibold text-paper">New enquiry</span>
            <span className="block text-[10px] text-paper/50">Website · SEO · Social</span>
          </span>
          <span className="text-[9px] text-paper/35">now</span>
        </motion.div>

        {/* Chat window */}
        <div className="desk-drift absolute top-[34px] left-[34px] flex h-[432px] w-[390px] flex-col border border-paper/12 bg-char/90 shadow-[0_50px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-md [animation-delay:-4s]">
          <div className="flex items-center gap-3 border-b border-paper/10 px-4 py-3">
            <LogoMark className="size-8" />
            <span className="flex-1">
              <span className="block text-[13px] font-semibold text-paper">Wedigiting</span>
              <span className="flex items-center gap-1.5 text-[10px] text-paper/50">
                <span className="size-1.5 rounded-full bg-ember" /> Studio · Chennai
              </span>
            </span>
            <span className="grid size-8 place-items-center rounded-full border border-paper/15 text-paper/70">
              <Phone className="size-3.5" />
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden px-4 py-4">
            {script.slice(0, visible).map((line, i) => (
              <Bubble key={`${run}-${i}`} line={line} />
            ))}
            <AnimatePresence>{typing && <Typing key={`t-${visible}`} side={typing} />}</AnimatePresence>
          </div>

          <div className="flex items-center gap-2 border-t border-paper/10 p-3">
            <span className="flex h-9 flex-1 items-center border border-paper/10 bg-paper/[0.04] px-3 text-[11px] text-paper/35">
              Write a message…
            </span>
            <span className="grid size-9 place-items-center bg-ember text-char">
              <Send className="size-4" strokeWidth={1.9} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
