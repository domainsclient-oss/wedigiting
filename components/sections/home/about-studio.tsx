"use client";

import { Fragment, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { DesignCards, DesignOverlay, useDesignPhase } from "./design-process-scene";
import { capsDisplay } from "@/components/motion/rising-words";
import { Magnetic } from "@/components/motion/magnetic";
import { useCalm } from "@/components/motion/use-calm";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/lib/type-scale";

const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------
   Content: genuine studio facts only (no history, numbers or awards)
------------------------------------------------------------------- */

const disciplines = [
  "Digital marketing",
  "Branding",
  "Creative design",
  "Website development",
  "Mobile applications",
  "Technology-driven experiences",
];

const principles = [
  {
    number: "01",
    title: "Creative Thinking",
    description:
      "We look for the idea that makes a brand hard to ignore, then shape it until it feels both surprising and true to who you are.",
  },
  {
    number: "02",
    title: "Strategic Execution",
    description:
      "Every idea is planned around your goals, produced with care and launched with a clear purpose, so the creative work has a job to do.",
  },
  {
    number: "03",
    title: "Technology with Purpose",
    description:
      "We choose platforms and build websites and apps because they serve your audience and your business, never just because they are new.",
  },
  {
    number: "04",
    title: "Meaningful Growth",
    description:
      "We measure what matters, learn from it and refine, aiming for growth that lasts: a stronger brand, better experiences and the right customers.",
  },
];

/* ------------------------------------------------------------------
   Motion primitives
------------------------------------------------------------------- */

const wordRise: Variants = { hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: 1.05, ease } } };

/**
 * One headline line whose words rise from their baselines. Accent words take
 * `accentClass`, so the highlight can change with the field it sits on.
 * Transform-only, so the app-wide MotionConfig removes it for reduced motion.
 */
function Line({
  text,
  accent = [],
  accentClass = "text-ember-3",
  className,
  delay = 0,
}: {
  text: string;
  accent?: string[];
  accentClass?: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <motion.span
      className={cn("block", className)}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
    >
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.07em] align-bottom">
            <motion.span variants={wordRise} className={cn("inline-block", accent.includes(w) && accentClass)}>
              {w}
            </motion.span>
          </span>
          {/* The space sits outside the clipped box so it never collapses. */}
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </motion.span>
  );
}

/** Soft rise for supporting copy. */
function Rise({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "li";
}) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.95, ease, delay }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/**
 * A media query read without a hydration mismatch: the server and the first
 * client render both see false, then the real value arrives.
 */
function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

const hiddenClip = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
} as const;

type FrameProps = {
  src: string;
  alt: string;
  ratio: string;
  sizes: string;
  from: keyof typeof hiddenClip;
  /** Parallax travel in percent of the frame; 0 disables it. */
  drift?: number;
  caption?: { number: string; label: string };
  className?: string;
  imageClassName?: string;
  position?: string;
  /** Play the live design-tool scene over and around the picture. */
  scene?: boolean;
};

/**
 * A photograph uncovered by a clip-path wipe, scaled down from 1.2 as it
 * opens, then drifting slightly inside its frame while it crosses the screen.
 */
function Frame({
  src,
  alt,
  ratio,
  sizes,
  from,
  drift = 6,
  caption,
  className,
  imageClassName,
  position,
  scene = false,
}: FrameProps) {
  const ref = useRef<HTMLElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const travel = calm ? 0 : drift;
  const y = useTransform(scrollYProgress, [0, 1], [`-${travel}%`, `${travel}%`]);
  const inView = useInView(ref, { amount: 0.3 });
  const run = scene && inView && !calm;
  const phase = useDesignPhase(run);

  // Pointer tilt with a glare that follows the pointer
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 140, damping: 18, mass: 0.5 };
  const tilt = scene && !calm ? 1 : 0;
  const rotateY = useSpring(useTransform(px, [0, 1], [-6 * tilt, 6 * tilt]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [5 * tilt, -5 * tilt]), spring);
  const glare = useMotionTemplate`radial-gradient(circle at ${useTransform(px, (v) => v * 100)}% ${useTransform(py, (v) => v * 100)}%, rgb(255 255 255 / 0.22), transparent 55%)`;
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.figure
      ref={ref}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      onPointerMove={scene ? onMove : undefined}
      onPointerLeave={scene ? onLeave : undefined}
      style={scene ? { rotateX, rotateY, transformPerspective: 1200 } : undefined}
      className={cn("group/frame relative", className)}
    >
      {scene && <DesignCards phase={phase} run={run} />}
      <motion.div
        variants={{
          hidden: { clipPath: hiddenClip[from] },
          // Reduced motion: the picture is simply there once it is in view.
          shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: calm ? 0 : 1.4, ease } },
        }}
        className={cn("relative overflow-hidden bg-char-2", ratio)}
      >
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%]">
          <motion.div
            variants={{ hidden: { scale: 1.2 }, shown: { scale: 1, transition: { duration: 1.9, ease } } }}
            className="absolute inset-0"
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              style={position ? { objectPosition: position } : undefined}
              className={cn(
                "object-cover transition-[scale,filter] duration-[1.2s] ease-[var(--ease)] group-hover/frame:scale-[1.04]",
                imageClassName,
              )}
            />
          </motion.div>
        </motion.div>
        {scene && (
          <>
            <DesignOverlay phase={phase} run={run} />
            <motion.div
              aria-hidden
              style={{ backgroundImage: glare }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/frame:opacity-100"
            />
          </>
        )}
      </motion.div>
      {caption && (
        <figcaption className="mt-3 flex items-center gap-3 text-[0.6875rem] font-medium tracking-[0.18em] uppercase">
          <span className="text-ember-ink tabular-nums">{caption.number}</span>
          <span className="h-px w-6 bg-current opacity-30 transition-[width] duration-700 ease-[var(--ease)] group-hover/frame:w-12" />
          <span className="opacity-70">{caption.label}</span>
        </figcaption>
      )}
    </motion.figure>
  );
}
/**
 * A bento tile: the picture opens from a rounded inset, settles from a slight
 * zoom, and on hover sharpens with an ember ring while its caption pill lifts.
 */
function Tile({
  src,
  alt,
  sizes,
  number,
  label,
  className,
  imageClassName,
  position,
  delay = 0,
  y,
}: {
  src: string;
  alt: string;
  sizes: string;
  number: string;
  label: string;
  className?: string;
  imageClassName?: string;
  position?: string;
  delay?: number;
  y?: MotionValue<number>;
}) {
  const calm = useCalm();
  return (
    <motion.figure
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      style={{ y }}
      className={cn("group/tile relative", className)}
    >
      <motion.div
        variants={{
          hidden: { clipPath: "inset(14% 14% 14% 14% round 1.25rem)", opacity: 0 },
          shown: {
            clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
            opacity: 1,
            transition: { duration: calm ? 0 : 1.2, ease, delay },
          },
        }}
        className="absolute inset-0 overflow-hidden rounded-[1.25rem] bg-char-2"
      >
        <motion.div
          variants={{ hidden: { scale: 1.25 }, shown: { scale: 1, transition: { duration: 1.8, ease, delay } } }}
          className="absolute inset-0"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            style={position ? { objectPosition: position } : undefined}
            className={cn(
              "object-cover transition-[scale,filter] duration-[1.2s] ease-[var(--ease)] group-hover/tile:scale-[1.06]",
              imageClassName,
            )}
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-char/55 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover/tile:opacity-100" />
        <div className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-char/10 ring-inset transition-[box-shadow] duration-700 group-hover/tile:ring-2 group-hover/tile:ring-ember/70" />
      </motion.div>

      <figcaption className="absolute bottom-3 left-3 z-10 flex items-center gap-2 rounded-full bg-paper/90 py-1.5 pr-3.5 pl-2 text-[0.625rem] font-medium tracking-[0.16em] text-char uppercase backdrop-blur-sm transition-transform duration-500 ease-[var(--ease)] group-hover/tile:-translate-y-1 md:bottom-4 md:left-4 md:text-[0.6875rem]">
        <span className="grid size-5 place-items-center rounded-full bg-ember text-[0.5625rem] text-char tabular-nums">
          {number.replace(/^0/, "")}
        </span>
        {label}
      </figcaption>
    </motion.figure>
  );
}

/** A scroll-linked horizontal shift, frozen when motion is reduced. */
function useShift(progress: MotionValue<number>, from: string, to: string, reduce: boolean) {
  return useTransform(progress, [0, 1], reduce ? ["0%", "0%"] : [from, to]);
}

/* ------------------------------------------------------------------
   Section
------------------------------------------------------------------- */

/**
 * About Wedigiting on the home page, told as a brand story in four movements:
 * an ivory chapter (headline, introduction, editorial collage), a charcoal
 * chapter of principles and an ember chapter for the studio's philosophy.
 */
export function AboutStudio() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative">
      <StoryChapter />
      <Principles />
      <Philosophy />
    </section>
  );
}

/* ---------- 1–3. Headline, who we are, visual story (ivory) ---------- */

function StoryChapter() {
  const collage = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: collage, offset: ["start end", "end start"] });
  const wordX = useShift(scrollYProgress, "0%", "-28%", calm);
  // Gentle depth: the big tile drifts slower than the small ones.
  const slow = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [24, -24]);
  const fast = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [56, -56]);

  return (
    <div className="relative isolate overflow-clip bg-paper pt-28 pb-28 text-char md:pt-36 md:pb-36 lg:pt-44 lg:pb-48">
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.07] mix-blend-multiply" />

      <div className="container-site">
        {/* ---------- Eyebrow ---------- */}
        <Rise className="flex items-center justify-between gap-6 border-b border-char/15 pb-5">
          <p className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] uppercase">
            <span className="size-2 rounded-full bg-ember" />
            Who we are
          </p>
          <p className="flex items-center gap-2 text-[0.75rem] tracking-[0.2em] text-char/60 uppercase">
            <MapPin aria-hidden className="size-4 shrink-0 text-ember" strokeWidth={2} />
            Chennai, India
          </p>
        </Rise>

        {/* ---------- Headline ---------- */}
        <h2
          id="about-title"
          className={cn(
            capsDisplay,
            "mt-10 md:mt-14",
            sectionHeading,
          )}
        >
          <Line text="We think different." accent={["different."]} />
          <Line text="We create" className="md:pl-[9%]" delay={0.14} />
          <Line text="with purpose." accent={["purpose."]} className="md:pl-[18%]" delay={0.24} />
        </h2>

        {/* ---------- Who we are ---------- */}
        <div className="mt-20 grid gap-14 md:mt-28 md:grid-cols-12 md:gap-x-8 lg:mt-36">
          <Frame
            src="/images/svc-branding.jpg"
            alt="A design team around one table, working through colour swatches, wireframes and a hand-drawn mind map"
            position="52% 50%"
            ratio="aspect-[4/5] md:aspect-[3/4]"
            sizes="(min-width: 1024px) 34vw, (min-width: 768px) 42vw, 100vw"
            from="bottom"
            drift={7}
            caption={{ number: "01", label: "Design process" }}
            scene
            className="md:sticky md:top-28 md:col-span-5 md:self-start lg:col-span-4"
          />

          <div className="md:col-span-7 md:pt-4 lg:col-span-7 lg:col-start-6 lg:pt-10">
            <Rise as="p" className="max-w-[32ch] font-[family-name:var(--font-statement)] text-[clamp(1.5rem,1.15rem+1.2vw,2.25rem)] leading-[1.25] font-normal tracking-[-0.02em] text-char/90 text-pretty">
              Wedigiting is a digital marketing and creative agency based in Chennai. We bring{" "}
              <span className="font-medium text-ember-ink">strategy, design and technology</span> together, so the ideas behind
              your brand and the experiences that carry it are shaped by one team.
            </Rise>

            <div className="mt-10 grid gap-6 text-body md:mt-12 lg:grid-cols-2 lg:gap-10">
              <Rise as="p" delay={0.08}>
                Our work spans digital marketing, branding and creative design, alongside website development and
                mobile applications. Each discipline informs the next: campaigns grow out of brand thinking, and every
                site or app is designed to tell your story as well as it performs.
              </Rise>
              <Rise as="p" delay={0.16}>
                We begin by understanding your business and the people you want to reach. From there we build
                technology-driven digital experiences with one clear aim: to help your brand be noticed, remembered
                and chosen.
              </Rise>
            </div>

            <ul aria-label="What we do" className="mt-12 border-t border-char/15 md:mt-16">
              {disciplines.map((d, i) => (
                <Rise
                  as="li"
                  key={d}
                  delay={0.05 * i}
                  className="group/item flex items-baseline gap-5 border-b border-char/15 py-3.5"
                >
                  <span className="w-6 text-[0.6875rem] text-char/55 tabular-nums transition-colors duration-500 group-hover/item:text-ember-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lead font-medium tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease)] group-hover/item:translate-x-2">
                    {d}
                  </span>
                  <span className="ml-auto h-px w-0 self-center bg-ember transition-[width] duration-700 ease-[var(--ease)] group-hover/item:w-10" />
                </Rise>
              ))}
            </ul>

            <Rise delay={0.1} className="mt-10">
              <Link
                href="/about"
                className="group/link inline-flex items-center gap-3 text-body font-medium link-line decoration-ember"
              >
                More about us
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-500 ease-[var(--ease)] group-hover/link:rotate-45"
                />
              </Link>
            </Rise>
          </div>
        </div>
      </div>

      {/* ---------- Visual story: a bento mosaic under a sliding type band ---------- */}
      <div ref={collage} className="relative mt-24 md:mt-32 lg:mt-36">
        {/* One slim outlined line glides sideways as the reader scrolls. */}
        <div aria-hidden className="pointer-events-none overflow-hidden border-y border-char/10 py-4 select-none md:py-5">
          <motion.p
            style={{ x: wordX }}
            className={cn(
              capsDisplay,
              "flex items-center gap-[0.45em] text-[clamp(2.25rem,5.2vw,4.75rem)] whitespace-nowrap text-transparent [-webkit-text-stroke:1.2px_rgb(14_13_12/0.4)]",
            )}
          >
            {["Think", "Design", "Build", "Create", "Grow", "Think", "Design", "Build", "Create", "Grow"].map(
              (w, i) => (
                <Fragment key={`${w}-${i}`}>
                  <span className={cn(i % 5 === 1 && "text-char/85 [-webkit-text-stroke:0]")}>{w}</span>
                  <span className="size-[0.16em] shrink-0 rounded-full bg-ember" />
                </Fragment>
              ),
            )}
          </motion.p>
        </div>

        <div className="container-site relative z-10 mt-10 md:mt-14">
          <div className="relative grid grid-cols-2 gap-3 md:grid-cols-12 md:grid-rows-[repeat(2,clamp(13rem,22vw,19rem))] md:gap-4">
            <Tile
              src="/images/about-collab-wall.jpg"
              alt="A team arranging colourful sticky notes on a glass wall during a brainstorm"
              sizes="(min-width: 768px) 50vw, 100vw"
              number="02"
              label="Creative collaboration"
              position="50% 40%"
              className="col-span-2 aspect-[4/3] md:col-span-6 md:row-span-2 md:aspect-auto"
              y={slow}
            />
            <Tile
              src="/images/about-brand-cards.jpg"
              alt="Printed brand identity cards laid out on a table, with a bright orange card at the centre"
              sizes="(min-width: 768px) 25vw, 50vw"
              number="03"
              label="Brand development"
              position="48% 50%"
              className="aspect-square md:col-span-3 md:aspect-auto"
              delay={0.1}
              y={fast}
            />

            {/* Ember quote tile */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease, delay: 0.2 }}
              style={{ y: fast }}
              className="field-ember relative flex aspect-square flex-col justify-between overflow-hidden rounded-[1.25rem] p-5 md:col-span-3 md:aspect-auto md:p-7"
            >
              <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(80%_80%_at_100%_0%,rgb(255_122_69/0.9),transparent)]" />
              <span className="text-[0.6875rem] font-medium tracking-[0.18em] uppercase">Our craft</span>
              <p className="text-[clamp(1rem,0.8rem+0.9vw,1.5rem)] leading-[1.2] font-medium tracking-[-0.02em] text-balance">
                Ideas sketched by hand, shaped into brands, and built with code that works as hard as the design.
              </p>
            </motion.div>

            <Tile
              src="/images/about-lettering.jpg"
              alt="A designer drawing hand lettering with a mechanical pencil on a light table"
              sizes="(min-width: 768px) 25vw, 50vw"
              number="04"
              label="Creative thinking"
              position="55% 50%"
              className="aspect-square md:col-span-3 md:aspect-auto"
              delay={0.25}
              y={fast}
            />
            <Tile
              src="/images/about-code-screen.jpg"
              alt="A monitor showing a code editor in a dark studio, photographed in black and white"
              sizes="(min-width: 768px) 25vw, 50vw"
              number="05"
              label="Digital technology"
              className="aspect-square md:col-span-3 md:aspect-auto"
              imageClassName="grayscale contrast-[1.08] group-hover/tile:grayscale-0"
              delay={0.35}
              y={fast}
            />

            {/* Spinning badge where the tiles meet */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.1, ease, delay: 0.5 }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden size-32 -translate-x-1/2 -translate-y-1/2 md:block lg:size-36"
            >
              <span className="absolute inset-0 rounded-full bg-char shadow-[0_20px_50px_-12px_rgb(14_13_12/0.5)]" />
              <svg
                viewBox="0 0 120 120"
                className={cn("absolute inset-0 size-full text-paper", !calm && "orbit-spin")}
                style={{ ["--dur" as string]: "18s" }}
              >
                <defs>
                  <path id="about-badge-ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text className="fill-current text-[10.5px] font-semibold tracking-[0.22em] uppercase">
                  <textPath href="#about-badge-ring" textLength="272" lengthAdjust="spacing">
                    Think · Design · Build · Grow ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-11 place-items-center rounded-full bg-ember text-char">
                  <ArrowUpRight className="size-5" />
                </span>
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 5. What drives us (charcoal) ---------- */

/** Desktop indents form a staircase down the page; each step moves further right. */
const steps = ["lg:ml-0", "lg:ml-[8%]", "lg:ml-[16%]", "lg:ml-[24%]"];

function Principles() {
  return (
    <div className="relative isolate overflow-hidden bg-char py-28 text-paper md:py-36 lg:py-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-1/3 right-[-20%] size-[70vw] max-w-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.08),transparent)]" />
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      </div>

      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <Rise as="p" className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-paper/70 uppercase">
              <span className="size-2 rounded-full bg-ember" />
              What drives us
            </Rise>
            <h3
              className={cn(
                capsDisplay,
                "mt-6",
                sectionHeading,
              )}
            >
              <Line text="Four principles," />
              <Line text="one way of working." accent={["one"]} accentClass="text-ember" delay={0.1} />
            </h3>
          </div>
          <Rise as="p" delay={0.15} className="max-w-[36ch] text-body text-paper/70 lg:col-span-3 lg:pb-3">
            They shape how we approach every brief, whether it is a single campaign, a new identity or a full digital
            product.
          </Rise>
        </div>

        <ol className="mt-16 border-t border-paper/12 md:mt-24">
          {principles.map((p, i) => (
            <motion.li
              key={p.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease, delay: 0.05 }}
              className="group/p relative border-b border-paper/12"
            >
              {/* Ember wash rises from the baseline on hover */}
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-paper/[0.035] transition-transform duration-700 ease-[var(--ease)] group-hover/p:scale-y-100"
              />
              <div
                className={cn(
                  "grid items-center gap-x-6 gap-y-4 py-10 md:grid-cols-[auto_1fr] md:gap-x-10 md:py-12 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,22rem)] lg:gap-x-14",
                  steps[i],
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    capsDisplay,
                    "text-[clamp(4.5rem,16vw,7rem)] text-transparent tabular-nums transition-colors duration-700 ease-[var(--ease)] [-webkit-text-stroke:1.5px_var(--color-ember)] group-hover/p:text-ember lg:text-[clamp(6rem,9vw,9.5rem)]",
                  )}
                >
                  {p.number}
                </span>
                <h4
                  className={cn(
                    capsDisplay,
                    "text-[clamp(2rem,7vw,3rem)] transition-transform duration-700 ease-[var(--ease)] md:group-hover/p:translate-x-2 lg:text-[clamp(2.25rem,3.4vw,3.75rem)]",
                  )}
                >
                  <span className="sr-only">{p.number}. </span>
                  {p.title}
                </h4>
                <p className="max-w-[40ch] text-body text-paper/70 transition-colors duration-500 group-hover/p:text-paper md:col-start-2 lg:col-start-3 lg:row-start-1">
                  {p.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---------- 6. Brand philosophy (ember) ---------- */

function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Lines drift apart only where there is room; on phones they hold the margin.
  const wide = useMedia("(min-width: 768px)");
  const still = calm || !wide;
  const leftward = useShift(scrollYProgress, "5%", "-5%", still);
  const rightward = useShift(scrollYProgress, "-5%", "5%", still);

  return (
    <div
      ref={ref}
      className="field-ember relative isolate overflow-hidden py-28 md:py-40 lg:py-52"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,rgb(255_122_69/0.9),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_70%_at_0%_100%,rgb(232_72_15/0.8),transparent)]" />
        <div className="grain absolute inset-0 opacity-[0.12] mix-blend-multiply" />
      </div>

      <div className="container-site">
        <Rise className="flex items-center justify-between gap-6 border-b border-char/20 pb-5">
          <p className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] uppercase">
            <span className="size-2 rounded-full bg-char" />
            Our philosophy
          </p>
          <p className="text-[0.75rem] tracking-[0.2em] uppercase">Wedigiting</p>
        </Rise>

        <h3
          className={cn(
            capsDisplay,
            "mt-14 md:mt-20",
            sectionHeading,
          )}
        >
          <motion.span style={{ x: leftward }} className="block">
            <Line text="Great work" />
          </motion.span>
          <motion.span style={{ x: rightward }} className="block md:pl-[9%]">
            <Line text="starts with" delay={0.12} />
          </motion.span>
          <motion.span style={{ x: leftward }} className="block md:pl-[18%]">
            <Line text="great thinking." accent={["thinking."]} accentClass="text-paper" delay={0.22} />
          </motion.span>
        </h3>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:items-end">
          <Rise as="p" className="max-w-[40ch] text-lead leading-[1.3] md:col-span-6 lg:col-span-5">
            Before a single pixel is designed, we ask what your brand needs to say and who it needs to reach. The
            answer guides everything we make.
          </Rise>
          <Rise delay={0.12} className="md:col-span-6 md:justify-self-end lg:col-span-7">
            <Magnetic strength={0.22}>
              <Link
                href="/contact"
                className="group/cta relative isolate flex items-center gap-5 overflow-hidden rounded-full border border-char/30 py-3 pr-3 pl-7 transition-colors duration-500 ease-[var(--ease)] before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-full before:bg-char before:transition-transform before:duration-700 before:ease-[var(--ease)] hover:border-char hover:text-paper hover:before:scale-y-100"
              >
                <span className={cn(capsDisplay, "text-[clamp(1.375rem,2.6vw,2rem)] whitespace-nowrap")}>
                  Start a conversation
                </span>
                <span className="grid size-12 place-items-center rounded-full bg-char text-ember transition-[background-color,color,rotate] duration-500 ease-[var(--ease)] group-hover/cta:rotate-45 group-hover/cta:bg-ember group-hover/cta:text-char md:size-14">
                  <ArrowUpRight aria-hidden className="size-5 md:size-6" />
                </span>
              </Link>
            </Magnetic>
          </Rise>
        </div>
      </div>
    </div>
  );
}
