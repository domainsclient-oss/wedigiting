"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useCalm } from "@/components/motion/use-calm";
import { Magnetic } from "@/components/motion/magnetic";
import { BrandStack, stackLabels, useStackCycle } from "@/components/sections/home/brand-stack";
import { Arrow, buttonClasses } from "@/components/ui/link-button";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/** Three set lines; `accent` words are set in ember. */
const headline: { text: string; accent?: boolean }[][] = [
  [{ text: "We" }, { text: "make" }, { text: "digital" }],
  [{ text: "ideas" }, { text: "impossible", accent: true }],
  [{ text: "to" }, { text: "ignore." }],
];

/** Fine pointer + motion allowed: the only case where pointer effects run. */
function usePointerParallax(enabled: boolean) {
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  useEffect(() => {
    if (!enabled || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      nx.set(e.clientX / window.innerWidth - 0.5);
      ny.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, nx, ny]);
  const spring = { stiffness: 50, damping: 18, mass: 0.6 };
  return { nx: useSpring(nx, spring), ny: useSpring(ny, spring) };
}

/**
 * Home opener. Left: descriptor, headline rising word by word, sentence and
 * actions. Right: the five capabilities as an exploded, breathing stack in a
 * pool of ember light, tilting toward the pointer.
 * Below: capability labels and a scroll cue.
 */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { nx, ny } = usePointerParallax(!reduce);
  const { active, pick } = useStackCycle();

  // Pointer: the sculpture leans and drifts; the light drifts the other way.
  const artX = useTransform(nx, [-0.5, 0.5], [-22, 22]);
  const artY = useTransform(ny, [-0.5, 0.5], [-16, 16]);
  const tiltY = useTransform(nx, [-0.5, 0.5], [-7, 7]);
  const tiltX = useTransform(ny, [-0.5, 0.5], [6, -6]);
  const lightX = useTransform(nx, [-0.5, 0.5], [30, -30]);
  const lightY = useTransform(ny, [-0.5, 0.5], [20, -20]);

  // Scroll: copy lifts and fades; the sculpture sinks more slowly.
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const sinkY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-char text-paper lg:h-[100svh] lg:min-h-[46rem]"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Base: charcoal falling to black at the edges */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_40%,#1c1714_0%,#0e0d0c_55%,#070606_100%)]" />
        {/* Warm key light behind the sculpture: low, steady and tight (no breathing haze) */}
        <motion.div
          style={{ x: lightX, y: lightY }}
          className="absolute top-[10%] left-1/2 size-[90vw] -translate-x-1/2 lg:top-[2%] lg:left-auto lg:right-[-6%] lg:size-[50vw] lg:translate-x-0"
        >
          <div className="size-full rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.11),rgb(255_90_31/0.03)_60%,transparent)]" />
        </motion.div>
        {/* Column guides draw down from the top: crisp structure instead of haze */}
        <motion.div
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: reduce ? 0 : 1.6, ease, delay: 0.1 }}
          className="hero-guides absolute inset-0 hidden lg:block"
        />
        <div className="grain absolute inset-0 opacity-[0.035] mix-blend-overlay" />
        {/* Light vignette and the hand-off to the next chapter */}
        <div className="absolute inset-0 shadow-[inset_0_0_10rem_rgb(0_0_0/0.4)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-char" />
      </div>

      {/* Cinematic open: the room fades up from black */}
      <motion.div
        aria-hidden
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 z-30 bg-black"
      />

      <div className="container-site relative flex min-h-[100svh] flex-col pt-24 pb-6 md:pt-28 lg:h-full lg:min-h-0 lg:pt-28 lg:pb-8">
        {/* ---------- Sculpture ---------- */}
        <motion.div
          aria-hidden
          style={{ y: sinkY }}
          className="pointer-events-none relative mx-auto aspect-[4/5] h-[min(46svh,27rem)] md:h-[min(46svh,32rem)] lg:absolute lg:top-1/2 lg:right-[-1%] lg:mx-0 lg:h-[min(86svh,54rem)] lg:-translate-y-[48%] xl:right-[1%]"
        >
          {/* The five capabilities, built up as an exploded stack that leans toward the pointer */}
          <div className="absolute inset-0 [perspective:1400px]">
            <motion.div
              style={{ x: artX, y: artY, rotateX: tiltX, rotateY: tiltY }}
              className="relative size-full [transform-style:preserve-3d]"
            >
              <BrandStack active={active} />
            </motion.div>
          </div>
        </motion.div>

        {/* ---------- Copy ---------- */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="relative z-10 mt-6 md:mt-10 lg:my-auto lg:max-w-[min(60%,52rem)] lg:pt-4"
        >
          <p className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-paper/70 uppercase">
            <motion.span
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease, delay: 0.3 }}
              className="h-px w-10 origin-left bg-ember"
            />
            <span className="inline-block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, ease, delay: 0.45 }}
              >
                Creative &amp; digital agency · Chennai
              </motion.span>
            </span>
          </p>

          <h1
            id="hero-title"
            className="hero-type mt-5 text-[clamp(2.6rem,12vw,4.25rem)] md:mt-6 md:text-[clamp(3.75rem,9vw,5.75rem)] lg:text-[min(5.5vw,11.5svh)] 2xl:text-[min(5.5vw,11.5svh,8rem)]"
          >
            {headline.map((line, li) => (
              <span
                key={li}
                className="block overflow-hidden pt-[0.04em] pb-[0.06em] lg:whitespace-nowrap"
              >
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease, delay: 0.5 + li * 0.11 }}
                >
                  {line.map((word, wi) => (
                    <span
                      key={word.text}
                      className={cn(word.accent && "text-ember")}
                    >
                      {word.text}
                      {wi < line.length - 1 && " "}
                    </span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.95 }}
            className="mt-6 max-w-[38ch] text-lead text-paper/80 md:mt-8"
          >
            Strategy, creativity and technology come together to build
            meaningful digital experiences and business growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1.08 }}
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4 md:mt-10"
          >
            <Magnetic>
              <Link
                href="/contact"
                className={buttonClasses({ variant: "ember", size: "lg" })}
              >
                Start a project <Arrow />
              </Link>
            </Magnetic>
            <Magnetic strength={0.2}>
              <Link
                href="/work"
                className="group/btn relative isolate inline-flex h-14 items-center gap-3 overflow-hidden border border-paper/25 px-7 text-body font-medium text-paper transition-colors duration-500 ease-[var(--ease)] before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-paper before:transition-transform before:duration-500 before:ease-[var(--ease)] hover:border-paper hover:text-char hover:before:scale-y-100"
              >
                See our work <Arrow />
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* ---------- Footer row ---------- */}
        <div className="relative z-10 mt-12 flex items-end justify-between gap-6 pt-5 lg:mt-0">
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease, delay: 1.1 }}
            className="absolute inset-x-0 top-0 h-px origin-left bg-paper/10"
          />
          <ul
            aria-label="What we do"
            className="flex flex-wrap gap-x-5 gap-y-2 text-small text-paper/60 md:gap-x-8"
          >
            {stackLabels.map((c, i) => {
              const on = i === active;
              return (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 1.25 + i * 0.06 }}
                >
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={on}
                    className={cn(
                      "group/cap flex cursor-pointer items-baseline gap-2 py-1 transition-colors duration-500",
                      on ? "text-ember" : "text-paper/60 hover:text-paper",
                    )}
                  >
                    <span className="text-[0.6875rem] tabular-nums">0{i + 1}</span>
                    <span className="relative">
                      {c}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute -bottom-1 left-0 h-px bg-ember transition-[width] duration-500 ease-[var(--ease)]",
                          on ? "w-full" : "w-0 group-hover/cap:w-full group-hover/cap:bg-paper/40",
                        )}
                      />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            href="#services"
            className="group flex shrink-0 items-center gap-3 text-[0.6875rem] tracking-[0.2em] text-paper/60 uppercase transition-colors hover:text-paper"
          >
            <span className="hidden sm:inline">Scroll</span>
            <span className="relative h-10 w-px overflow-hidden bg-paper/20">
              <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-ember" />
            </span>
            <span className="sr-only">to services</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
