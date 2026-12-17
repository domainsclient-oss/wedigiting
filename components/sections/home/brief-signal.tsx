"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Check, CheckCheck, FileText, Send } from "lucide-react";
import { useCalm } from "@/components/motion/use-calm";
import { useStageScale } from "@/components/motion/use-stage-scale";
import { LogoMark } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const W = 800;
const H = 500;

/** The Wedigiting node the brief flies into. */
const NODE = { x: 640, y: 196 };
/** From the brief's send button, a rising arc into the node. */
const ARC = `M364 364 C 470 400, 520 150, ${NODE.x - 18} ${NODE.y + 6}`;

const fields = [
  { label: "Project", value: "New brand + website" },
  { label: "Goal", value: "More enquiries online" },
  { label: "Timeline", value: "This quarter" },
];
const chips = ["Branding", "Website", "SEO"];

/**
 * Step timeline (ms). 1–3: fields typed · 4: services picked · 5: sent, the
 * plane flies the arc · 6: Wedigiting receives it · 7: the team writes back.
 */
const timeline = [600, 1500, 2400, 3300, 4300, 6000, 7200];
const LOOP = 11500;

function Typed({ text, on, last }: { text: string; on: boolean; last: boolean }) {
  return (
    <span className="relative inline-flex items-center">
      <motion.span
        className="whitespace-nowrap"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: on ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
        transition={{ duration: on ? text.length * 0.035 : 0, ease: "linear" }}
      >
        {text}
      </motion.span>
      {last && <span className="desk-caret ml-0.5 h-3.5 w-px bg-ember" />}
    </span>
  );
}

/**
 * Home "Let's connect" artwork: a project brief is written out, sent, and flies
 * as a paper plane along a signal arc to the Wedigiting team, which pings,
 * confirms receipt and starts writing back. Then it plays again.
 */
export function BriefSignal() {
  const calm = useCalm();
  const { ref, scale } = useStageScale(W, H);
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (calm) return;
    const timers = [window.setTimeout(() => setStep(0), 0)];
    timeline.forEach((t, i) => timers.push(window.setTimeout(() => setStep(i + 1), t)));
    timers.push(window.setTimeout(() => setRun((r) => r + 1), LOOP));
    return () => timers.forEach(clearTimeout);
  }, [run, calm]);

  const s = calm ? timeline.length : step;
  const sent = s >= 5;
  const received = s >= 6;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="An animated project brief is filled in and sent; it flies as a paper plane to the Wedigiting team, who confirm it was received and starts writing back."
      className="absolute inset-0 overflow-hidden bg-char-2"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(65%_75%_at_80%_38%,#2a170c_0%,#1c1a18_55%,#121110_100%)]" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      </div>

      {/* ---------- Stage ---------- */}
      <div
        aria-hidden
        key={run}
        className="absolute top-1/2 left-1/2 origin-center"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        <svg className="absolute inset-0" width={W} height={H}>
          <defs>
            <pattern id="bs-dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill="rgb(239 238 234 / 0.15)" />
            </pattern>
            <radialGradient id="bs-fade" cx={NODE.x} cy={NODE.y} r="440" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="bs-mask">
              <rect width={W} height={H} fill="url(#bs-fade)" />
            </mask>
            <linearGradient id="bs-arc" x1="364" y1="364" x2={NODE.x} y2={NODE.y} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="rgb(255 90 31 / 0.15)" />
              <stop offset="1" stopColor="rgb(255 122 69 / 0.95)" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#bs-dots)" mask="url(#bs-mask)" />

          {/* Orbit rings around the Wedigiting node */}
          <circle cx={NODE.x} cy={NODE.y} r="74" fill="none" stroke="rgb(239 238 234 / 0.1)" />
          <circle
            cx={NODE.x}
            cy={NODE.y}
            r="118"
            fill="none"
            stroke="rgb(239 238 234 / 0.08)"
            strokeDasharray="2 6"
            className={calm ? undefined : "orbit-spin"}
            style={{ transformOrigin: `${NODE.x}px ${NODE.y}px` }}
          />

          {/* Waiting trail, then the signal arc drawing in once sent */}
          <path d={ARC} fill="none" stroke="rgb(239 238 234 / 0.1)" strokeWidth="1" strokeDasharray="2 6" />
          <motion.path
            d={ARC}
            fill="none"
            stroke="url(#bs-arc)"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: sent ? 1 : 0 }}
            transition={{ duration: calm ? 0 : 1.5, ease: "easeInOut" }}
          />
        </svg>

        {/* Paper plane riding the arc */}
        {!calm && sent && (
          <motion.span
            className="absolute top-0 left-0 text-ember drop-shadow-[0_0_10px_rgb(255_90_31/0.8)]"
            style={{ offsetPath: `path("${ARC}")`, offsetRotate: "auto 45deg" }}
            initial={{ offsetDistance: "0%", opacity: 0 }}
            animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.5, ease: "easeInOut", opacity: { duration: 1.5, times: [0, 0.1, 0.85, 1] } }}
          >
            <Send className="size-5 fill-ember/30" strokeWidth={1.75} />
          </motion.span>
        )}

        {/* ---------- Wedigiting node ---------- */}
        <div className="absolute" style={{ left: NODE.x, top: NODE.y }}>
          {[0, 1].map((r) => (
            <span
              key={r}
              className="contact-sonar absolute top-1/2 left-1/2 size-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ember/40"
              style={{ animationDelay: `${r * 1.8}s` }}
            />
          ))}
          {received && !calm && (
            <motion.span
              className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ember"
              initial={{ scale: 0.4, opacity: 1 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 1.2, ease }}
            />
          )}
          <span className="absolute top-1/2 left-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.32),transparent)]" />
          <motion.span
            className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-paper/15 bg-char/90 shadow-[0_0_40px_rgb(255_90_31/0.35)]"
            animate={received && !calm ? { scale: [1, 1.12, 1] } : undefined}
            transition={{ duration: 0.6, ease }}
          >
            <LogoMark className="size-8" />
          </motion.span>
          <p className="absolute top-11 left-1/2 -translate-x-1/2 text-center text-[9px] font-medium tracking-[0.22em] whitespace-nowrap text-paper/50 uppercase">
            Wedigiting team
          </p>
        </div>

        {/* ---------- Receipt ---------- */}
        <motion.div
          className="absolute top-[284px] left-[476px] w-[296px] border border-paper/12 bg-char/90 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md"
          initial={false}
          animate={received ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: calm ? 0 : 0.8, ease }}
        >
          <div className="flex items-center gap-3 p-3">
            <span className="grid size-8 shrink-0 place-items-center bg-ember text-char">
              <Check className="size-4" strokeWidth={2.4} />
            </span>
            <span className="flex-1">
              <span className="block text-[12px] font-semibold text-paper">Brief received</span>
              <span className="block text-[10px] text-paper/50">Branding · Website · SEO</span>
            </span>
            <CheckCheck className="size-4 text-ember" />
          </div>
          <motion.div
            className="flex items-center gap-2 overflow-hidden border-t border-paper/10 px-3"
            initial={false}
            animate={s >= 7 ? { height: 38, opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: calm ? 0 : 0.6, ease }}
          >
            <span className="flex gap-1">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="size-1.5 rounded-full bg-ember"
                  animate={calm ? undefined : { y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15, ease: "easeInOut" }}
                />
              ))}
            </span>
            <span className="text-[10.5px] text-paper/70">The team is writing back…</span>
          </motion.div>
        </motion.div>

        {/* ---------- The brief ---------- */}
        <motion.div
          className="absolute top-[64px] left-[40px] w-[340px] border border-paper/12 bg-char/90 shadow-[0_50px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-md"
          initial={calm ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: sent ? 0.6 : 1, y: sent ? -6 : 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <div className="flex items-center gap-3 border-b border-paper/10 px-4 py-3">
            <span className="grid size-8 place-items-center bg-ember/15 text-ember">
              <FileText className="size-4" strokeWidth={1.75} />
            </span>
            <span className="flex-1">
              <span className="block text-[12.5px] font-semibold text-paper">Your project brief</span>
              <span className="block text-[10px] text-paper/45">To: Wedigiting</span>
            </span>
            <span className="text-[8px] font-semibold tracking-[0.2em] text-paper/40 uppercase">
              {sent ? "Sent" : "Draft"}
            </span>
          </div>

          <div className="grid gap-3.5 px-4 pt-4 pb-3">
            {fields.map((f, i) => (
              <div key={f.label} className="border-b border-paper/10 pb-2.5">
                <p className="text-[8.5px] font-medium tracking-[0.2em] text-paper/40 uppercase">{f.label}</p>
                <p className="mt-1 h-4 text-[13px] text-paper">
                  <Typed text={f.value} on={s >= i + 1} last={!calm && s === i + 1} />
                </p>
              </div>
            ))}
            <div className="flex h-6 gap-1.5">
              {chips.map((c, i) => (
                <motion.span
                  key={c}
                  className="flex items-center border border-ember/50 bg-ember/10 px-2 text-[10px] text-paper/90"
                  initial={false}
                  animate={s >= 4 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: calm ? 0 : 0.45, ease, delay: calm ? 0 : i * 0.12 }}
                >
                  {c}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="flex justify-end px-4 pb-4">
            <motion.span
              className={cn(
                "flex h-9 items-center gap-2 px-4 text-[11px] font-semibold",
                sent ? "bg-ember/20 text-ember" : "bg-ember text-char",
              )}
              animate={s === 4 && !calm ? { scale: [1, 0.94, 1] } : { scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              {sent ? "Sent" : "Send brief"}
              <Send className="size-3.5" strokeWidth={2} />
            </motion.span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
