"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform, type Variants } from "motion/react";
import { ArrowUpRight, Heart, MessageCircle, Play, Search, Send, Sparkles } from "lucide-react";
import { useCalm } from "@/components/motion/use-calm";
import { useStageScale } from "@/components/motion/use-stage-scale";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const CYCLE = 8000;
const W = 800;
const H = 500;
const QUERY = "digital marketing agency";

const stack: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.11, delayChildren: 0.2 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const grow: Variants = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 0.8, ease } },
};

/** A grey text stand-in. */
function Bar({ w, className }: { w: number; className?: string }) {
  return <motion.span variants={grow} style={{ width: w }} className={cn("block h-2 origin-left bg-paper/20", className)} />;
}

/* ---------------------------------------------------------------
   Website build (Website Development, Branding, Graphics)
---------------------------------------------------------------- */
function BrowserWindow({ run, calm }: { run: number; calm: boolean }) {
  return (
    <div className="desk-drift absolute top-[46px] left-[34px] h-[330px] w-[480px] border border-paper/12 bg-char/85 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] backdrop-blur-md">
      <div className="flex h-8 items-center gap-1.5 border-b border-paper/10 px-3">
        {[0, 1, 2].map((d) => (
          <span key={d} className="size-2 rounded-full bg-paper/20" />
        ))}
        <span className="ml-3 flex h-4 w-44 items-center gap-1.5 bg-paper/5 px-2 text-[9px] tracking-wide text-paper/45">
          <span className="size-1.5 rounded-full bg-ember" />
          yourbrand.com
        </span>
        <span className="ml-auto text-[8px] font-medium tracking-[0.2em] text-ember uppercase">Live build</span>
      </div>

      <motion.div
        key={run}
        variants={stack}
        initial={calm ? "shown" : "hidden"}
        animate="shown"
        className="relative h-[calc(100%-2rem)] p-5"
      >
        {/* Nav */}
        <motion.div variants={rise} className="flex items-center gap-2">
          <span className="size-3.5 bg-ember" />
          <span className="h-2 w-14 bg-paper/50" />
          <span className="ml-auto flex gap-3">
            {[28, 24, 30].map((w, i) => (
              <span key={i} style={{ width: w }} className="h-1.5 bg-paper/20" />
            ))}
          </span>
        </motion.div>

        <div className="mt-7 grid grid-cols-[1fr_150px] gap-6">
          {/* Hero copy */}
          <div className="space-y-2.5">
            <motion.span variants={grow} className="block h-4 w-[230px] origin-left bg-paper/80" />
            <motion.span variants={grow} className="block h-4 w-[180px] origin-left bg-paper/80" />
            <motion.span variants={grow} className="block h-4 w-[120px] origin-left bg-ember" />
            <div className="space-y-1.5 pt-2">
              <Bar w={210} />
              <Bar w={170} />
            </div>
            <motion.span
              variants={rise}
              className="desk-cta mt-3 inline-flex h-7 items-center gap-1.5 bg-ember px-3 text-[10px] font-semibold text-char"
            >
              Get started <ArrowUpRight className="size-3" />
            </motion.span>
          </div>

          {/* Hero picture */}
          <motion.div
            variants={{
              hidden: { clipPath: "inset(100% 0 0 0)" },
              shown: { clipPath: "inset(0% 0 0 0)", transition: { duration: 1, ease } },
            }}
            className="relative h-[130px] overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#ff8a55,#ff5a1f_40%,#4a1a08_100%)]"
          >
            <Sparkles className="absolute right-3 bottom-3 size-5 text-char/70" strokeWidth={1.6} />
            <span className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-char/30" />
          </motion.div>
        </div>

        {/* Cards */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((c) => (
            <motion.div key={c} variants={rise} className="border border-paper/10 bg-paper/[0.03] p-2.5">
              <span className={cn("block size-4", c === 1 ? "bg-ember" : "bg-paper/25")} />
              <span className="mt-2 block h-1.5 w-[80%] bg-paper/30" />
              <span className="mt-1.5 block h-1.5 w-[55%] bg-paper/15" />
            </motion.div>
          ))}
        </div>

        {/* Cursor travels to the button and clicks */}
        {!calm && (
          <motion.svg
            viewBox="0 0 24 24"
            className="absolute top-0 left-0 size-5 drop-shadow-[0_2px_6px_rgb(0_0_0/0.6)]"
            initial={{ x: 380, y: 250, opacity: 0 }}
            animate={{ x: [380, 380, 70, 70, 70], y: [250, 250, 180, 180, 180], opacity: [0, 1, 1, 1, 0], scale: [1, 1, 1, 0.8, 1] }}
            transition={{ duration: 3.4, times: [0, 0.35, 0.7, 0.8, 1], ease: "easeInOut", delay: 1.6 }}
          >
            <path d="M4 2 L4 19 L9 14.5 L12.5 22 L15.5 20.6 L12 13.2 L18.5 13 Z" fill="#efeeea" stroke="#0e0d0c" strokeWidth="1.2" />
          </motion.svg>
        )}
      </motion.div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Social post (Social Media, Video, Mobile Apps)
---------------------------------------------------------------- */
function Phone({ run, calm }: { run: number; calm: boolean }) {
  const likes = useMotionValue(calm ? 1284 : 940);
  const label = useTransform(likes, (v) => `${Math.round(v).toLocaleString("en-IN")} likes`);

  useEffect(() => {
    if (calm) {
      likes.set(1284);
      return;
    }
    likes.set(940);
    const c = animate(likes, 1284, { duration: 4.5, ease: "easeOut", delay: 1.2 });
    return () => c.stop();
  }, [run, calm, likes]);

  return (
    <div className="desk-drift absolute top-[22px] left-[566px] h-[400px] w-[196px] rounded-[30px] border border-paper/15 bg-char p-2.5 shadow-[0_50px_90px_-30px_rgb(0_0_0/0.9)] [animation-delay:-3s]">
      <div className="relative h-full overflow-hidden rounded-[22px] bg-char-2">
        <span className="absolute top-2 left-1/2 h-3.5 w-14 -translate-x-1/2 rounded-full bg-char" />
        <div className="flex items-center gap-2 px-3 pt-8 pb-2.5">
          <span className="size-6 rounded-full bg-[conic-gradient(from_200deg,#ff5a1f,#ff7a45,#c2380a,#ff5a1f)] p-[2px]">
            <span className="block size-full rounded-full bg-char-2" />
          </span>
          <span className="text-[10px] font-semibold text-paper/85">yourbrand</span>
          <span className="ml-auto text-[9px] text-paper/35">Sponsored</span>
        </div>

        {/* Video post */}
        <div className="relative h-[176px] overflow-hidden bg-[linear-gradient(160deg,#2a2724,#0e0d0c)]">
          <motion.div
            className="absolute -inset-10 bg-[radial-gradient(circle_at_center,rgb(255_90_31/0.55),transparent_60%)]"
            animate={calm ? undefined : { scale: [1, 1.25, 1], rotate: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-char">
            <Play className="ml-0.5 size-4 fill-current" />
          </span>
          <div className="absolute inset-x-3 bottom-3 h-[3px] bg-paper/20">
            <motion.div
              key={run}
              className="h-full origin-left bg-ember"
              initial={{ scaleX: calm ? 0.6 : 0 }}
              animate={{ scaleX: calm ? 0.6 : 1 }}
              transition={{ duration: CYCLE / 1000, ease: "linear" }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 px-3 pt-3 text-paper/80">
          <motion.span
            key={run}
            initial={{ scale: 1 }}
            animate={calm ? undefined : { scale: [1, 1, 1.35, 1] }}
            transition={{ duration: 0.8, times: [0, 0.4, 0.7, 1], delay: 1.4 }}
          >
            <Heart className="size-4 fill-ember text-ember" />
          </motion.span>
          <MessageCircle className="size-4" />
          <Send className="size-4" />
        </div>
        <motion.p className="px-3 pt-2 text-[10px] font-semibold text-paper/85 tabular-nums">{label}</motion.p>
        <div className="space-y-1.5 px-3 pt-2">
          <span className="block h-1.5 w-[85%] bg-paper/20" />
          <span className="block h-1.5 w-[60%] bg-paper/12" />
        </div>

        {/* Floating hearts */}
        {!calm &&
          [0, 1, 2].map((h) => (
            <motion.span
              key={`${run}-${h}`}
              className="absolute bottom-24 left-6 text-ember"
              initial={{ y: 0, x: 0, opacity: 0, scale: 0.6 }}
              animate={{ y: -120, x: [0, 10, -6, 8], opacity: [0, 1, 0], scale: 1 }}
              transition={{ duration: 2.2, delay: 1.6 + h * 0.45, ease: "easeOut" }}
            >
              <Heart className="size-3.5 fill-current" />
            </motion.span>
          ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Search (SEO, Content)
---------------------------------------------------------------- */
function SearchCard({ run, calm }: { run: number; calm: boolean }) {
  return (
    <div className="desk-drift absolute top-[346px] left-[300px] w-[300px] border border-paper/12 bg-char/90 p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md [animation-delay:-6s]">
      <div className="flex h-8 items-center gap-2 border border-paper/12 bg-char-2 px-2.5">
        <Search className="size-3.5 text-paper/50" />
        <motion.span
          key={run}
          className="flex text-[11px] text-paper/85"
          initial="hidden"
          animate="shown"
          variants={{ hidden: {}, shown: { transition: { staggerChildren: calm ? 0 : 0.05, delayChildren: 0.6 } } }}
        >
          {QUERY.split("").map((ch, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: calm ? 1 : 0 }, shown: { opacity: 1, transition: { duration: 0.01 } } }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
          <span className="desk-caret ml-px w-px bg-ember" />
        </motion.span>
      </div>
      <motion.div
        key={`r-${run}`}
        initial={calm ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 2.2 }}
        className="mt-2.5 flex items-center gap-2.5 border-l-2 border-ember bg-ember/10 px-2.5 py-2"
      >
        <span className="grid size-5 place-items-center bg-ember text-[10px] font-bold text-char">1</span>
        <span className="flex-1">
          <span className="block text-[10px] font-semibold text-paper/90">yourbrand.com</span>
          <span className="mt-1 block h-1 w-28 bg-paper/20" />
        </span>
        <span className="text-[8px] font-medium tracking-[0.18em] text-ember uppercase">Page one</span>
      </motion.div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Analytics (Analysis & Reporting)
---------------------------------------------------------------- */
const bars = [32, 44, 38, 56, 50, 70, 64, 88];

function AnalyticsCard({ run, calm }: { run: number; calm: boolean }) {
  return (
    <div className="desk-drift absolute top-[318px] left-[8px] w-[250px] border border-paper/12 bg-char/90 p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md [animation-delay:-1.5s]">
      <div className="flex items-baseline justify-between">
        <span className="text-[8px] font-medium tracking-[0.2em] text-paper/45 uppercase">Monthly report</span>
        <span className="flex items-center gap-0.5 text-[10px] font-semibold text-ember">
          <ArrowUpRight className="size-3" /> Trending up
        </span>
      </div>
      <motion.div
        key={run}
        className="mt-3 flex h-[88px] items-end gap-2"
        initial="hidden"
        animate="shown"
        variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.08, delayChildren: 0.9 } } }}
      >
        {bars.map((h, i) => (
          <motion.span
            key={i}
            style={{ height: h }}
            className={cn("flex-1 origin-bottom", i === bars.length - 1 ? "bg-ember" : "bg-paper/20")}
            variants={{
              hidden: { scaleY: calm ? 1 : 0 },
              shown: { scaleY: 1, transition: { duration: 0.8, ease } },
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Services banner artwork: a studio desk where the work happens live. A site
 * builds itself, a post collects likes, a search lands on page one and the
 * month's numbers climb. The scene replays every few seconds.
 */
export function StudioDesk() {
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
      aria-label="An animated studio desk: a website building itself, a social video post gathering likes, a search result ranking on page one and a monthly report trending up."
      className="absolute inset-0 overflow-hidden bg-char-2"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_60%_40%,#24170f_0%,#1c1a18_55%,#121110_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(239_238_234/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(239_238_234/0.04)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
        <div className="hero-glow absolute top-[35%] left-[62%] size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.2),transparent)]" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      </div>

      {/* ---------- Stage ---------- */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 origin-center"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        <BrowserWindow run={run} calm={calm} />
        <AnalyticsCard run={run} calm={calm} />
        <Phone run={run} calm={calm} />
        <SearchCard run={run} calm={calm} />
      </div>
    </div>
  );
}
