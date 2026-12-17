"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { SceneChip, scenes, type SceneName } from "./process-scenes";
import { capsDisplay } from "@/components/motion/rising-words";
import { useCalm } from "@/components/motion/use-calm";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/lib/type-scale";

const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------
   Content
------------------------------------------------------------------- */

type Stage = {
  number: string;
  name: string;
  heading: string;
  description: string;
  image: { src: string; alt: string; position?: string };
  /** Frame proportion; every stage shares it so the four read as one set. */
  ratio: string;
  /** Desktop placement of the picture within its half of the spread. */
  frame: string;
  sizes: string;
  from: "left" | "right" | "bottom";
};

const stages: Stage[] = [
  {
    number: "01",
    name: "Discover",
    heading: "Understand before creating.",
    description:
      "We learn about your business, audience, goals and challenges to identify the right opportunities.",
    image: {
      src: "/images/process-discover.jpg",
      alt: "A brainstorming table covered in handwritten yellow sticky notes, with several people sorting ideas",
    },
    ratio: "aspect-[4/3] lg:aspect-[5/4]",
    frame: "lg:w-[92%]",
    sizes: "(min-width: 1024px) 40vw, (min-width: 768px) 70vw, 90vw",
    from: "left",
  },
  {
    number: "02",
    name: "Strategize",
    heading: "Build a clear direction.",
    description: "We develop a focused strategy, creative direction and execution roadmap.",
    image: {
      src: "/images/process-strategize.jpg",
      alt: "A strategist pointing at a planning wall of notes, lit by blue light through window blinds",
      position: "35% 50%",
    },
    ratio: "aspect-[4/3] lg:aspect-[5/4]",
    frame: "lg:w-[92%]",
    sizes: "(min-width: 1024px) 40vw, (min-width: 768px) 70vw, 90vw",
    from: "right",
  },
  {
    number: "03",
    name: "Create",
    heading: "Turn ideas into reality.",
    description:
      "Our team brings the strategy to life through design, development and creative execution.",
    image: {
      src: "/images/process-create.jpg",
      alt: "Hand-drawn website wireframes in a sketchbook beside an orange pen",
    },
    ratio: "aspect-[4/3] lg:aspect-[5/4]",
    frame: "lg:w-[92%]",
    sizes: "(min-width: 1024px) 40vw, (min-width: 768px) 70vw, 90vw",
    from: "bottom",
  },
  {
    number: "04",
    name: "Grow",
    heading: "Improve and move forward.",
    description:
      "We monitor performance, identify opportunities and continuously improve digital experiences.",
    image: {
      src: "/images/process-grow.jpg",
      alt: "A laptop on a dark glass table showing a performance dashboard with charts",
      position: "40% 50%",
    },
    ratio: "aspect-[4/3] lg:aspect-[5/4]",
    frame: "lg:w-[92%]",
    sizes: "(min-width: 1024px) 40vw, (min-width: 768px) 70vw, 90vw",
    from: "right",
  },
];

/* ------------------------------------------------------------------
   Motion helpers
------------------------------------------------------------------- */


const rise: Variants = { hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: 1.05, ease } } };

/** A line of display type whose words rise from their baselines, one after another. */
function Words({
  text,
  accent = [],
  className,
  delay = 0,
}: {
  text: string;
  accent?: string[];
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <motion.span
      className={cn("block", className)}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
    >
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.07em] align-bottom">
            <motion.span variants={rise} className={cn("inline-block", accent.includes(w) && "text-ember")}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </motion.span>
  );
}

const hiddenClip = {
  bottom: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
} as const;

/* ------------------------------------------------------------------
   Stage picture
------------------------------------------------------------------- */

function StagePicture({
  stage,
  active,
  calm,
  flip,
}: {
  stage: Stage;
  active: boolean;
  calm: boolean;
  flip: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ["0%", "0%"] : ["-7%", "7%"]);
  const run = active && !calm;
  const { Scene, Chip } = scenes[stage.name as SceneName];

  // Pointer tilt with a glare that follows the pointer
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 140, damping: 18, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [0, 1], calm ? [0, 0] : [-6, 6]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], calm ? [0, 0] : [5, -5]), spring);
  const glare = useMotionTemplate`radial-gradient(circle at ${useTransform(px, (v) => v * 100)}% ${useTransform(py, (v) => v * 100)}%, rgb(255 255 255 / 0.16), transparent 55%)`;
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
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
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={cn("group/pic relative", stage.frame, flip && "lg:ml-auto")}
    >
      <SceneChip side={flip ? "left" : "right"}>
        <Chip run={run} />
      </SceneChip>
      <motion.div
        variants={{
          hidden: { clipPath: hiddenClip[stage.from] },
          shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: calm ? 0 : 1.4, ease } },
        }}
        className={cn(
          "relative overflow-hidden bg-char-2 transition-shadow duration-700",
          stage.ratio,
          active && "shadow-[0_40px_90px_-30px_rgb(255_90_31/0.35)]",
        )}
      >
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[9%]">
          <motion.div
            variants={{ hidden: { scale: 1.28 }, shown: { scale: 1, transition: { duration: 2, ease } } }}
            className="absolute inset-0"
          >
          <motion.div
            className="absolute inset-0"
            animate={run ? { scale: [1, 1.07, 1], x: ["0%", "-1.5%", "0%"] } : { scale: 1, x: "0%" }}
            transition={run ? { duration: 16, repeat: Infinity, ease: "easeInOut" } : { duration: 1.2, ease }}
          >
            <Image
              src={stage.image.src}
              alt={stage.image.alt}
              fill
              sizes={stage.sizes}
              style={stage.image.position ? { objectPosition: stage.image.position } : undefined}
              className={cn(
                "object-cover transition-[scale,filter] duration-[1.4s] ease-[var(--ease)] group-hover/stage:scale-[1.06]",
                active ? "saturate-100" : "saturate-[0.55] brightness-[0.8]",
              )}
            />
          </motion.div>
          </motion.div>
        </motion.div>
        {/* Grade and an ember edge that lights with the active stage */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-char/50 via-transparent to-transparent" />
        {/* Stage scene: an animated layer that acts out what this stage does */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: active ? 1 : 0.45 }}
          transition={{ duration: 0.8 }}
        >
          <Scene run={run} />
        </motion.div>
        <motion.div
          aria-hidden
          style={{ backgroundImage: glare }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/pic:opacity-100"
        />
        <div
          className={cn(
            "pointer-events-none absolute inset-0 ring-1 ring-inset transition-[box-shadow] duration-700",
            active ? "ring-ember/50" : "ring-paper/10",
          )}
        />
        <span className="absolute bottom-4 left-4 text-[0.6875rem] font-medium tracking-[0.2em] text-paper/85 uppercase md:bottom-5 md:left-5">
          {stage.number} / {stage.name}
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   Stage
------------------------------------------------------------------- */

function StageRow({
  stage,
  index,
  active,
  calm,
  register,
}: {
  stage: Stage;
  index: number;
  active: boolean;
  calm: boolean;
  register: (index: number, el: HTMLLIElement | null) => void;
}) {
  const flip = index % 2 === 1; // picture on the right of the line on desktop
  const titleId = `process-${stage.name.toLowerCase()}-title`;

  return (
    <li
      id={`process-${stage.name.toLowerCase()}`}
      aria-labelledby={titleId}
      aria-current={active ? "step" : undefined}
      ref={(el) => register(index, el)}
      className="group/stage relative grid scroll-mt-32 gap-8 pl-12 md:pl-20 lg:grid-cols-2 lg:gap-0 lg:pl-0"
    >
      {/* Node on the timeline */}
      <span
        aria-hidden
        className="absolute top-2 left-[11px] z-10 -translate-x-1/2 md:left-[23px] lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2"
      >
        <span
          className={cn(
            "grid size-5 place-items-center rounded-full border transition-[border-color,background-color,scale] duration-500 ease-[var(--ease)]",
            active ? "scale-110 border-ember bg-char" : "border-paper/25 bg-char",
          )}
        >
          <span
            className={cn(
              "size-2 rounded-full transition-[background-color,scale] duration-500 ease-[var(--ease)]",
              active ? "scale-100 bg-ember" : "scale-75 bg-paper/30",
            )}
          />
        </span>
      </span>

      {/* Picture half */}
      <div
        className={cn(
          "md:w-[80%] lg:w-auto",
          flip ? "md:ml-auto lg:order-2 lg:ml-0 lg:pl-[clamp(3rem,6vw,6.5rem)]" : "lg:pr-[clamp(3rem,6vw,6.5rem)]",
        )}
      >
        <StagePicture stage={stage} active={active} calm={calm} flip={flip} />
      </div>

      {/* Text half */}
      <div
        className={cn(
          "relative lg:self-center",
          flip
            ? "lg:order-1 lg:pr-[clamp(3rem,6vw,6.5rem)] lg:text-right"
            : "lg:pl-[clamp(3rem,6vw,6.5rem)]",
        )}
      >
        {/* Number: digits rise in, then outline fills when the stage is active */}
        <motion.span
          aria-hidden
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.6 }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.09 } } }}
          className={cn(
            capsDisplay,
            "flex text-[clamp(3.25rem,14vw,4.5rem)] tabular-nums transition-colors duration-700 ease-[var(--ease)] md:text-[clamp(4rem,8vw,5.25rem)] lg:text-[clamp(4rem,5.5vw,5.75rem)]",
            flip && "lg:justify-end",
            active
              ? "text-ember [-webkit-text-stroke:0px_transparent]"
              : "text-transparent [-webkit-text-stroke:1px_rgb(239_238_234/0.32)]",
          )}
        >
          {stage.number.split("").map((d, i) => (
            <span key={i} className="inline-block overflow-hidden pt-[0.04em]">
              <motion.span
                variants={{ hidden: { y: "105%" }, shown: { y: "0%", transition: { duration: 1.1, ease } } }}
                className="inline-block"
              >
                {d}
              </motion.span>
            </span>
          ))}
        </motion.span>

        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.5 }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }}
          className={cn("mt-3 md:mt-4", flip && "lg:ml-auto")}
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
            className={cn(
              "flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] uppercase",
              flip && "lg:justify-end",
            )}
          >
            <span className={cn("transition-colors duration-500", active ? "text-ember" : "text-paper/55")}>
              {stage.number}
            </span>
            <span
              className={cn(
                "h-px bg-current transition-[width,opacity] duration-700 ease-[var(--ease)]",
                active ? "w-10 opacity-60" : "w-6 opacity-30",
              )}
            />
            <span className="text-paper">{stage.name}</span>
          </motion.p>

          <h3
            id={titleId}
            className={cn(
              capsDisplay,
              "mt-4 text-[clamp(1.75rem,7vw,2.25rem)] transition-transform duration-700 ease-[var(--ease)] md:text-[clamp(2rem,4.5vw,2.75rem)] lg:text-[clamp(2rem,2.6vw,2.875rem)]",
              flip ? "lg:group-hover/stage:-translate-x-2" : "lg:group-hover/stage:translate-x-2",
            )}
          >
            <span className="sr-only">{`Stage ${stage.number}, ${stage.name}: `}</span>
            <Words text={stage.heading} />
          </h3>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }}
            className={cn(
              "mt-4 max-w-[36ch] text-body leading-[1.55] transition-colors duration-500",
              active ? "text-paper" : "text-paper/70",
              flip && "lg:ml-auto",
            )}
          >
            {stage.description}
          </motion.p>
        </motion.div>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------
   Timeline rail
------------------------------------------------------------------- */

function Rail({ progress, calm }: { progress: MotionValue<number>; calm: boolean }) {
  const smooth = useSpring(progress, { stiffness: 120, damping: 30, mass: 0.4 });
  const fill = calm ? progress : smooth;
  const glowTop = useTransform(fill, (v) => `${v * 100}%`);
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 bottom-0 left-[11px] w-px -translate-x-1/2 md:left-[23px] lg:left-1/2"
    >
      <div className="absolute inset-0 bg-paper/12" />
      <motion.div style={{ scaleY: fill }} className="absolute inset-0 origin-top bg-ember" />
      {/* A soft glow riding the leading edge of the fill */}
      <motion.div
        style={{ top: glowTop }}
        className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_24px_6px_rgb(255_90_31/0.45)]"
      />
    </div>
  );
}

/* ------------------------------------------------------------------
   Section
------------------------------------------------------------------- */

/**
 * Our Process: four stages on a vertical timeline that fills as the reader
 * scrolls. On desktop the line runs down the middle and same-size pictures
 * alternate sides; tablet and phone keep the line
 * on the left with the stages stacked beside it.
 */
export function Process() {
  const timeline = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 55%", "end 55%"] });
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const register = (i: number, el: HTMLLIElement | null) => {
    rows.current[i] = el;
  };

  // Glide to a stage, landing it just below the sticky header.
  const glide = useRef<{ stop: () => void } | null>(null);
  const goToStage = (e: React.MouseEvent<HTMLAnchorElement>, name: string) => {
    const el = document.getElementById(`process-${name}`);
    if (!el) return;
    e.preventDefault();
    const target = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 120);
    history.replaceState(null, "", `#process-${name}`);
    glide.current?.stop();
    if (calm) {
      window.scrollTo(0, target);
      return;
    }
    const from = window.scrollY;
    const distance = Math.abs(target - from);
    glide.current = animate(from, target, {
      duration: Math.min(1.6, 0.7 + distance / 3000),
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => window.scrollTo(0, v),
    });
    // A wheel or touch from the reader takes over at once.
    const cancel = () => glide.current?.stop();
    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener("touchstart", cancel, { once: true, passive: true });
  };

  // The active stage is the last one whose top has crossed 55% of the screen,
  // read from layout on scroll so it is right in both directions.
  useMotionValueEvent(scrollYProgress, "change", () => {
    const line = window.innerHeight * 0.55;
    let next = 0;
    rows.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top <= line) next = i;
    });
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative isolate overflow-clip bg-char py-28 text-paper md:py-36 lg:py-44"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[8%] left-[-30%] size-[80vw] max-w-[70rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.07),transparent)]" />
        <div className="absolute right-[-30%] bottom-[5%] size-[70vw] max-w-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.06),transparent)]" />
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      </div>

      <div className="container-site">
        {/* ---------- Introduction ---------- */}
        <header className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-paper/70 uppercase"
            >
              <span className="size-2 rounded-full bg-ember" />
              How we work
            </motion.p>
            <h2
              id="process-title"
              className={cn(
                capsDisplay,
                "mt-6",
                sectionHeading,
              )}
            >
              <Words text="From first thought" />
              <Words text="to something" className="md:pl-[12%]" delay={0.1} />
              <Words text="extraordinary." accent={["extraordinary."]} className="md:pl-[24%]" delay={0.18} />
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="max-w-[34ch] text-lead leading-[1.3] text-paper/80 lg:col-span-3 lg:pb-4"
          >
            Every great result starts with a clear idea, a thoughtful strategy and the right execution.
          </motion.p>
        </header>

        {/* ---------- Stage index (desktop): follows the active stage ---------- */}
        <div className="mt-20 hidden items-center gap-8 border-y border-paper/10 py-4 md:mt-28 lg:flex">
          {stages.map((s, i) => (
            <a
              key={s.number}
              href={`#process-${s.name.toLowerCase()}`}
              onClick={(e) => goToStage(e, s.name.toLowerCase())}
              className="group/idx flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] uppercase"
              aria-current={active === i ? "step" : undefined}
            >
              <span className={cn("tabular-nums transition-colors duration-500", active === i ? "text-ember" : "text-paper/40")}>
                {s.number}
              </span>
              <span
                className={cn(
                  "transition-colors duration-500 group-hover/idx:text-paper",
                  active === i ? "text-paper" : "text-paper/50",
                )}
              >
                {s.name}
              </span>
            </a>
          ))}
          <span className="ml-auto text-[0.75rem] tracking-[0.2em] text-paper/40 uppercase tabular-nums">
            <span className="text-paper">{stages[active].number}</span> / 04
          </span>
        </div>

        {/* ---------- Timeline ---------- */}
        <div className="relative mt-16 md:mt-24 lg:mt-28">
          <div ref={timeline} className="relative">
            <Rail progress={scrollYProgress} calm={calm} />
            <ol className="relative grid gap-16 md:gap-20 lg:gap-24">
              {stages.map((stage, i) => (
                <StageRow
                  key={stage.number}
                  stage={stage}
                  index={i}
                  active={active === i}
                  calm={calm}
                  register={register}
                />
              ))}
            </ol>
          </div>

          {/* ---------- End of the line ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.9, ease }}
            className="relative mt-24 flex flex-col gap-3 pl-12 md:mt-32 md:pl-20 lg:items-center lg:pl-0 lg:text-center"
          >
            <span
              aria-hidden
              className="absolute top-1 left-[11px] size-3 -translate-x-1/2 rotate-45 bg-ember md:left-[23px] lg:static lg:mb-4 lg:translate-x-0"
            />
            <p className="max-w-[36ch] text-body text-paper/70">
              Growth feeds the next round of discovery, so every cycle starts from what the last one taught us.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
