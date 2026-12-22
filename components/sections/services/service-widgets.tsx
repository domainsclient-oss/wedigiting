"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { Check, Heart, MessageCircle, PenTool, Play, Search, Send, Square, Type } from "lucide-react";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------
   Helpers
------------------------------------------------------------------- */

/** Steps through 0..count-1 every `ms` while `run` is true; holds at `rest` otherwise. */
export function usePhase(count: number, ms: number, run: boolean, rest = count - 1) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setI((p) => (p + 1) % count), ms);
    return () => window.clearInterval(id);
  }, [count, ms, run]);
  return run ? i : rest;
}

/** A glass panel in the site's language: square corners, hairline ring, blur. */
export function Panel({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "w-[17rem] bg-char/85 p-4 text-paper shadow-[0_30px_70px_-20px_rgb(0_0_0/0.85)] ring-1 ring-paper/15 backdrop-blur-md",
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[0.625rem] font-medium tracking-[0.2em] text-paper/55 uppercase">{label}</span>
        <span className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-70 motion-reduce:hidden" />
          <span className="relative size-1.5 rounded-full bg-ember" />
        </span>
      </div>
      {children}
    </div>
  );
}

const Bar = ({ w, className }: { w: string; className?: string }) => (
  <span className={cn("block h-1.5 rounded-full bg-paper/15", className)} style={{ width: w }} />
);

/* ------------------------------------------------------------------
   One widget per service
------------------------------------------------------------------- */

/** SEO: your site climbs the results to the top. */
function SeoWidget({ run }: { run: boolean }) {
  const phase = usePhase(4, 1700, run, 3);
  const pos = [2, 1, 0, 0][phase];
  const others = ["a", "b"];
  const order = [...others];
  order.splice(pos, 0, "you");
  return (
    <Panel label="Search results">
      <div className="mb-3 flex items-center gap-2 bg-paper/[0.06] px-2.5 py-2 ring-1 ring-paper/10">
        <Search className="size-3.5 text-paper/50" aria-hidden />
        <span className="text-[0.6875rem] text-paper/60">agency near me</span>
      </div>
      <ul className="grid gap-1.5">
        {order.map((k) => (
          <motion.li
            key={k}
            layout
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className={cn(
              "flex items-center gap-2.5 px-2.5 py-2",
              k === "you" ? "bg-ember/15 ring-1 ring-ember/50" : "bg-paper/[0.03]",
            )}
          >
            <span className={cn("size-4 shrink-0 rounded-full", k === "you" ? "bg-ember" : "bg-paper/15")} />
            <span className="grid flex-1 gap-1">
              {k === "you" ? (
                <span className="text-[0.6875rem] font-semibold text-paper">yourbrand.com</span>
              ) : (
                <Bar w="70%" />
              )}
              <Bar w={k === "you" ? "85%" : "50%"} className="h-1 bg-paper/10" />
            </span>
            {k === "you" && pos === 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-ember px-1.5 py-0.5 text-[0.5625rem] font-bold text-char"
              >
                TOP
              </motion.span>
            )}
          </motion.li>
        ))}
      </ul>
    </Panel>
  );
}

/** Social: a post with hearts drifting up from it. */
function SocialWidget({ run }: { run: boolean }) {
  return (
    <Panel label="New post" className="relative">
      <div className="flex items-center gap-2">
        <span className="size-6 rounded-full bg-gradient-to-br from-ember to-ember-2 ring-2 ring-char" />
        <span className="grid gap-1">
          <span className="text-[0.6875rem] font-semibold">yourbrand</span>
          <Bar w="3.5rem" className="h-1 bg-paper/10" />
        </span>
      </div>
      <div className="relative mt-3 aspect-[16/10] overflow-hidden bg-[radial-gradient(120%_90%_at_20%_10%,#ff7a45,#e8480f_45%,#1c1a18_100%)]">
        <span className="hero-type absolute bottom-2 left-3 text-[1.6rem] text-char">Launch day</span>
      </div>
      <div className="mt-3 flex items-center gap-4 text-paper/70">
        <motion.span
          animate={run ? { scale: [1, 1.3, 1] } : undefined}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1.1 }}
        >
          <Heart className="size-4 fill-ember text-ember" aria-hidden />
        </motion.span>
        <MessageCircle className="size-4" aria-hidden />
        <Send className="size-4" aria-hidden />
      </div>
      {run &&
        [0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="absolute bottom-8 left-5 text-ember"
            initial={{ y: 0, x: 0, opacity: 0, scale: 0.6 }}
            animate={{ y: -150, x: [0, 10 - i * 6, -6 + i * 4], opacity: [0, 1, 0], scale: [0.6, 1, 0.8] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.65, ease: "easeOut" }}
          >
            <Heart className="size-3.5 fill-current" aria-hidden />
          </motion.span>
        ))}
    </Panel>
  );
}

/** Content: an article writes itself, then publishes. */
function ContentWidget({ run }: { run: boolean }) {
  const cycle = usePhase(2, 5200, run, 0);
  const lines = ["100%", "92%", "96%", "64%"];
  return (
    <Panel label="Draft">
      <div key={cycle} className="grid gap-2">
        <motion.span
          className="hero-type block origin-left text-[1.25rem]"
          initial={run ? { opacity: 0, y: 8 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          The guide your customers search for
        </motion.span>
        {lines.map((w, i) => (
          <motion.span
            key={i}
            className="block h-1.5 origin-left rounded-full bg-paper/20"
            style={{ width: w }}
            initial={run ? { scaleX: 0 } : false}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.35, ease }}
          />
        ))}
        <motion.span
          className="mt-1 inline-flex w-fit items-center gap-1.5 bg-ember px-2 py-1 text-[0.625rem] font-bold tracking-[0.12em] text-char uppercase"
          initial={run ? { opacity: 0, scale: 0.7 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 2.4, ease }}
        >
          <Check className="size-3" strokeWidth={3} aria-hidden /> Published
        </motion.span>
      </div>
    </Panel>
  );
}

/** Branding: a colour and type system assembles. */
function BrandingWidget({ run }: { run: boolean }) {
  const cycle = usePhase(2, 5200, run, 0);
  const swatches = [
    { c: "bg-ember", n: "Ember" },
    { c: "bg-char ring-1 ring-paper/20", n: "Char" },
    { c: "bg-paper", n: "Paper" },
    { c: "bg-stone", n: "Stone" },
  ];
  return (
    <Panel label="Brand system">
      <div key={cycle} className="flex items-end gap-4">
        <motion.span
          className="hero-type text-[3.25rem] leading-none text-paper"
          style={{ textTransform: "none" }}
          initial={run ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          Aa
        </motion.span>
        <div className="grid flex-1 grid-cols-4 gap-1.5">
          {swatches.map((s, i) => (
            <motion.span
              key={s.n}
              className="grid gap-1"
              initial={run ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.15, ease }}
            >
              <span className={cn("block aspect-[3/4]", s.c)} />
              <span className="text-[0.5rem] tracking-[0.12em] text-paper/50 uppercase">{s.n}</span>
            </motion.span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 border-t border-paper/10 pt-3">
        <span className="grid size-7 place-items-center bg-ember text-[0.75rem] font-black text-char">Y</span>
        <span className="text-[0.6875rem] font-semibold tracking-[0.04em]">Your brand</span>
        <span className="ml-auto text-[0.5625rem] tracking-[0.16em] text-paper/45 uppercase">v1.0</span>
      </div>
    </Panel>
  );
}

/** Video: an edit timeline with a playhead sweeping across. */
function VideoWidget({ run }: { run: boolean }) {
  const t = useMotionValue(run ? 0 : 0.62);
  useEffect(() => {
    if (!run) return;
    const c = animate(t, [0, 1], { duration: 7, repeat: Infinity, ease: "linear" });
    return () => c.stop();
  }, [run, t]);
  const left = useTransform(t, (v) => `${v * 100}%`);
  const code = useTransform(t, (v) => `00:${String(Math.floor(v * 30)).padStart(2, "0")}`);
  const clips = [
    { w: "28%", c: "bg-ember/80" },
    { w: "18%", c: "bg-ember-2/60" },
    { w: "34%", c: "bg-ember/50" },
    { w: "20%", c: "bg-paper/30" },
  ];
  return (
    <Panel label="Edit">
      <div className="relative grid aspect-video place-items-center bg-[radial-gradient(90%_90%_at_70%_20%,#3a2116,#121110)]">
        <span className="grid size-10 place-items-center rounded-full bg-paper/90 text-char">
          <Play className="ml-0.5 size-4 fill-current" aria-hidden />
        </span>
        <motion.span className="absolute right-2 bottom-2 text-[0.625rem] text-paper/80 tabular-nums">{code}</motion.span>
      </div>
      <div className="relative mt-3">
        <div className="flex h-5 gap-0.5">
          {clips.map((c, i) => (
            <span key={i} className={cn("h-full", c.c)} style={{ width: c.w }} />
          ))}
        </div>
        <div className="mt-0.5 flex h-2.5 gap-0.5">
          <span className="h-full w-[60%] bg-paper/15" />
          <span className="h-full w-[40%] bg-paper/10" />
        </div>
        <motion.span style={{ left }} className="absolute -top-1 -bottom-1 w-px bg-paper">
          <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-paper" />
        </motion.span>
      </div>
    </Panel>
  );
}

/** Graphics: a pen tool draws a curve, anchors and handles appear. */
function GraphicWidget({ run }: { run: boolean }) {
  const cycle = usePhase(2, 4800, run, 0);
  const path = "M14 96 C 54 8, 104 12, 124 58 S 196 112, 226 22";
  const anchors = [
    [14, 96],
    [124, 58],
    [226, 22],
  ];
  return (
    <Panel label="Artboard">
      <div className="flex gap-3">
        <div className="flex flex-col gap-1.5 text-paper/50">
          <span className="grid size-6 place-items-center bg-ember text-char">
            <PenTool className="size-3.5" aria-hidden />
          </span>
          <span className="grid size-6 place-items-center ring-1 ring-paper/10">
            <Square className="size-3" aria-hidden />
          </span>
          <span className="grid size-6 place-items-center ring-1 ring-paper/10">
            <Type className="size-3" aria-hidden />
          </span>
        </div>
        <svg
          key={cycle}
          viewBox="0 0 240 118"
          className="flex-1 bg-[linear-gradient(rgb(239_238_234/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(239_238_234/0.05)_1px,transparent_1px)] bg-[size:12px_12px]"
        >
          <line x1="54" y1="8" x2="14" y2="96" stroke="rgb(239 238 234 / 0.3)" strokeDasharray="2 3" />
          <line x1="104" y1="12" x2="124" y2="58" stroke="rgb(239 238 234 / 0.3)" strokeDasharray="2 3" />
          <motion.path
            d={path}
            fill="none"
            stroke="var(--color-ember)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={run ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
          {anchors.map(([x, y], i) => (
            <motion.rect
              key={i}
              x={x - 3.5}
              y={y - 3.5}
              width="7"
              height="7"
              fill="#0e0d0c"
              stroke="#efeeea"
              strokeWidth="1.5"
              initial={run ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.95 }}
            />
          ))}
          <circle cx="54" cy="8" r="2.5" fill="#efeeea" />
          <circle cx="104" cy="12" r="2.5" fill="#efeeea" />
        </svg>
      </div>
    </Panel>
  );
}

/** Mobile apps: screens slide past inside a phone. */
function MobileWidget({ run }: { run: boolean }) {
  const screen = usePhase(3, 2300, run, 0);
  const screens = [
    // Home: a hero card and a list
    <div key="home" className="grid gap-1.5">
      <span className="block aspect-[16/11] bg-gradient-to-br from-ember to-ember-3" />
      <Bar w="80%" />
      <Bar w="55%" className="bg-paper/10" />
      <div className="mt-1 grid grid-cols-2 gap-1.5">
        <span className="aspect-square bg-paper/10" />
        <span className="aspect-square bg-paper/10" />
      </div>
    </div>,
    // Product: image, title, add button
    <div key="product" className="grid gap-1.5">
      <span className="block aspect-square bg-[radial-gradient(circle_at_40%_35%,#ff7a45,#2a2724_70%)]" />
      <Bar w="70%" />
      <Bar w="40%" className="bg-paper/10" />
      <span className="mt-1 block bg-ember py-1.5 text-center text-[0.5rem] font-bold tracking-[0.14em] text-char uppercase">
        Add
      </span>
    </div>,
    // Done
    <div key="done" className="grid place-items-center gap-2 pt-8">
      <span className="grid size-9 place-items-center rounded-full bg-ember text-char">
        <Check className="size-4" strokeWidth={3} aria-hidden />
      </span>
      <Bar w="60%" />
      <Bar w="40%" className="bg-paper/10" />
    </div>,
  ];
  return (
    <div className="w-[10.5rem] rounded-[1.6rem] bg-char p-2 shadow-[0_30px_70px_-20px_rgb(0_0_0/0.85)] ring-1 ring-paper/20">
      <div className="relative h-[17rem] overflow-hidden rounded-[1.2rem] bg-char-2">
        <span className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-paper/20" />
        <AnimatePresence initial={false}>
          <motion.div
            key={screen}
            className="absolute inset-x-3 top-6"
            initial={{ x: "120%" }}
            animate={{ x: 0 }}
            exit={{ x: "-120%" }}
            transition={{ duration: 0.6, ease }}
          >
            {screens[screen]}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1">
          {screens.map((_, i) => (
            <span
              key={i}
              className={cn("h-1 rounded-full transition-all duration-500", i === screen ? "w-4 bg-ember" : "w-1 bg-paper/25")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Websites: a page assembles in a browser window. */
function WebWidget({ run }: { run: boolean }) {
  const cycle = usePhase(2, 5200, run, 0);
  const block = (i: number) => ({
    initial: run ? { opacity: 0, y: 12 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay: 0.2 + i * 0.3, ease },
  });
  return (
    <Panel label="Build" className="w-[18rem]">
      <div className="ring-1 ring-paper/10">
      <div className="flex items-center gap-1.5 border-b border-paper/10 bg-paper/[0.03] px-3 py-2">
        <span className="size-1.5 rounded-full bg-paper/25" />
        <span className="size-1.5 rounded-full bg-paper/25" />
        <span className="size-1.5 rounded-full bg-paper/25" />
        <span className="ml-2 flex-1 bg-paper/[0.06] px-2 py-0.5 text-[0.5625rem] text-paper/55">yourbrand.com</span>
      </div>
      <div key={cycle} className="grid gap-2 p-3">
        <motion.div {...block(0)} className="flex items-center justify-between">
          <span className="size-3 bg-ember" />
          <span className="flex gap-1.5">
            <Bar w="1.25rem" className="h-1" />
            <Bar w="1.25rem" className="h-1" />
            <Bar w="1.25rem" className="h-1" />
          </span>
        </motion.div>
        <motion.div {...block(1)} className="grid grid-cols-[1.2fr_1fr] items-center gap-2 bg-paper/[0.04] p-2">
          <span className="grid gap-1">
            <span className="hero-type text-[0.95rem] leading-none">Grow online.</span>
            <Bar w="85%" className="h-1 bg-paper/10" />
            <span className="mt-1 block w-10 bg-ember py-0.5" />
          </span>
          <span className="aspect-[4/3] bg-gradient-to-br from-ember-2 to-ember-3" />
        </motion.div>
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span key={i} {...block(2 + i * 0.5)} className="grid gap-1 bg-paper/[0.04] p-1.5">
              <span className="aspect-[4/3] bg-paper/10" />
              <Bar w="80%" className="h-1" />
            </motion.span>
          ))}
        </div>
      </div>
      </div>
    </Panel>
  );
}

/** Analysis: a monthly report chart draws in. */
function AnalyticsWidget({ run }: { run: boolean }) {
  const cycle = usePhase(2, 5200, run, 0);
  const bars = [34, 48, 42, 60, 56, 74, 88];
  const line = "M8 70 C 40 66, 52 54, 80 52 S 130 40, 150 34 S 200 16, 232 10";
  return (
    <Panel label="Monthly report">
      <div className="mb-2 flex gap-3 text-[0.5625rem] tracking-[0.14em] text-paper/55 uppercase">
        <span className="flex items-center gap-1">
          <span className="size-1.5 bg-ember" /> SEO
        </span>
        <span className="flex items-center gap-1">
          <span className="size-1.5 bg-paper/40" /> Social
        </span>
        <span className="flex items-center gap-1">
          <span className="size-1.5 bg-ember-2/60" /> Ads
        </span>
      </div>
      <svg key={cycle} viewBox="0 0 240 84" className="w-full">
        {[20, 42, 64].map((y) => (
          <line key={y} x1="0" x2="240" y1={y} y2={y} stroke="rgb(239 238 234 / 0.07)" />
        ))}
        {bars.map((h, i) => (
          <motion.rect
            key={i}
            x={10 + i * 33}
            width="16"
            y={84 - h * 0.8}
            height={h * 0.8}
            fill={i === bars.length - 1 ? "var(--color-ember)" : "rgb(239 238 234 / 0.16)"}
            style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
            initial={run ? { scaleY: 0 } : false}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease }}
          />
        ))}
        <motion.path
          d={line}
          fill="none"
          stroke="var(--color-ember-2)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={run ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.8, ease: "easeInOut" }}
        />
      </svg>
    </Panel>
  );
}

export const serviceWidgets: Record<string, (p: { run: boolean }) => React.ReactNode> = {
  seo: SeoWidget,
  "social-media-marketing": SocialWidget,
  "content-marketing": ContentWidget,
  branding: BrandingWidget,
  "video-production": VideoWidget,
  "graphic-design": GraphicWidget,
  "mobile-app-development": MobileWidget,
  "website-development": WebWidget,
  "analytics-reporting": AnalyticsWidget,
};
