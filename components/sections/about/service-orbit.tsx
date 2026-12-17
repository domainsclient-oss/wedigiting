"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "@/lib/services";
import { useCalm } from "@/components/motion/use-calm";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const STEP = 2800;

/** Outer ring carries five services, inner ring four. */
const rings = [
  { items: services.slice(0, 5).map((s, i) => ({ s, i })), size: "100%", dur: "70s", dir: "normal" as const, offset: -90 },
  { items: services.slice(5).map((s, i) => ({ s, i: i + 5 })), size: "64%", dur: "52s", dir: "reverse" as const, offset: -45 },
];

/**
 * About banner artwork: the nine services orbit a glowing core. Every few
 * seconds the spotlight moves to the next service; the core and the caption
 * card follow it.
 */
export function ServiceOrbit() {
  const calm = useCalm();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setActive((a) => (a + 1) % services.length), STEP);
    return () => window.clearInterval(id);
  }, []);

  const current = services[active];
  const CoreIcon = current.icon;

  return (
    <div className="absolute inset-0 overflow-hidden bg-char-2">
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_50%,#24170f_0%,#1c1a18_55%,#121110_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(239_238_234/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(239_238_234/0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
        <div className="hero-glow absolute top-1/2 left-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.22),transparent)]" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      </div>

      {/* ---------- Orbit ---------- */}
      <div className="absolute top-1/2 left-1/2 aspect-square h-[84%] -translate-x-1/2 -translate-y-1/2">
        {rings.map((ring, r) => (
          <div
            key={r}
            className="orbit-spin absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/10"
            style={{ width: ring.size, "--dur": ring.dur, animationDirection: ring.dir } as React.CSSProperties}
          >
            {/* A short ember arc travelling with the ring */}
            <div aria-hidden className="absolute inset-[-1px] rounded-full [mask-image:conic-gradient(#000_0deg_40deg,transparent_40deg)] border border-ember/70" />
            {ring.items.map(({ s, i }, k) => {
              const angle = ((360 / ring.items.length) * k + ring.offset) * (Math.PI / 180);
              const Icon = s.icon;
              const on = i === active;
              return (
                <div
                  key={s.slug}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                >
                  <div
                    className="orbit-spin"
                    style={{ "--dur": ring.dur, animationDirection: ring.dir === "normal" ? "reverse" : "normal" } as React.CSSProperties}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={s.title}
                      aria-pressed={on}
                      className={cn(
                        "relative grid size-8 place-items-center rounded-full border transition-[background-color,border-color,color,transform,box-shadow] duration-700 ease-[var(--ease)] sm:size-11 lg:size-12",
                        on
                          ? "scale-110 border-ember bg-ember text-char shadow-[0_0_40px_rgb(255_90_31/0.6)]"
                          : "border-paper/15 bg-char/80 text-paper/70 backdrop-blur-sm hover:border-ember/60 hover:text-paper",
                      )}
                    >
                      {on && <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-ember motion-reduce:hidden" />}
                      <Icon aria-hidden className="size-3.5 sm:size-5" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {/* ---------- Core ---------- */}
        <div className="absolute top-1/2 left-1/2 grid aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff8a55,#ff5a1f_45%,#c2380a_100%)] text-char shadow-[0_0_80px_-10px_rgb(255_90_31/0.7),inset_0_-10px_30px_rgb(0_0_0/0.25)]">
          <div aria-hidden className="orbit-spin absolute inset-[-14%] rounded-full border border-dashed border-ember/40" style={{ "--dur": "40s" } as React.CSSProperties} />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={calm ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={calm ? undefined : { opacity: 0, scale: 0.6, rotate: 20 }}
              transition={{ duration: 0.6, ease }}
            >
              <CoreIcon aria-hidden className="size-7 sm:size-10 lg:size-12" strokeWidth={1.6} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ---------- Floating chips ---------- */}
      <div aria-hidden className="hero-float absolute top-[8%] left-[5%] hidden rounded-sm border border-paper/10 bg-char/70 p-3 backdrop-blur-md sm:block">
        <p className="text-[0.625rem] font-medium tracking-[0.18em] text-paper/50 uppercase">Growth, measured</p>
        <svg viewBox="0 0 120 40" className="mt-2 h-8 w-28 lg:h-10 lg:w-32">
          <motion.path
            d="M2 34 L18 28 L32 31 L48 20 L62 23 L78 12 L94 15 L118 4"
            fill="none"
            stroke="var(--color-ember)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: calm ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, ease, delay: 1, repeat: calm ? 0 : Infinity, repeatDelay: 3 }}
          />
        </svg>
      </div>

      <div
        aria-hidden
        className="hero-float absolute top-[10%] right-[5%] hidden items-center gap-3 rounded-sm border border-paper/10 bg-char/70 p-3 backdrop-blur-md [animation-delay:-5s] sm:flex"
      >
        <div className="flex -space-x-1.5">
          {["#ff5a1f", "#efeeea", "#a7a198", "#2a2724"].map((c) => (
            <span key={c} className="size-5 rounded-full border border-char" style={{ background: c }} />
          ))}
        </div>
        <p className="text-[0.625rem] font-medium tracking-[0.18em] text-paper/50 uppercase">Brand system</p>
      </div>

      {/* ---------- Caption ---------- */}
      <div className="absolute right-[5%] bottom-[6%] left-[5%] flex items-end justify-between gap-4 sm:right-auto sm:max-w-[19rem]">
        <div className="w-full overflow-hidden rounded-sm border border-paper/10 bg-char/75 p-3 backdrop-blur-md sm:p-4">
          <p className="flex items-center justify-between text-[0.625rem] font-medium tracking-[0.18em] text-paper/50 uppercase tabular-nums">
            <span>What we do</span>
            <span>
              <span className="text-ember">{String(active + 1).padStart(2, "0")}</span> / {String(services.length).padStart(2, "0")}
            </span>
          </p>
          <AnimatePresence mode="wait">
            <motion.p
              key={current.slug}
              initial={calm ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={calm ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease }}
              className="hero-type mt-2 text-[clamp(1.1rem,2vw,1.6rem)] text-paper"
            >
              {current.title}
            </motion.p>
          </AnimatePresence>
          <div className="mt-3 h-px w-full bg-paper/10">
            <motion.div
              key={`bar-${active}`}
              className="h-full bg-ember"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: STEP / 1000, ease: "linear" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
