"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useCalm } from "@/components/motion/use-calm";
import { portfolio, type PortfolioProject } from "@/lib/portfolio";
import { Magnetic } from "@/components/motion/magnetic";
import { RisingWords, capsDisplay } from "@/components/motion/rising-words";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/lib/type-scale";

const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Panel: one project in the expanding gallery (desktop)              */
/* ------------------------------------------------------------------ */

function Panel({
  project,
  index,
  active,
  onActivate,
}: {
  project: PortfolioProject;
  index: number;
  active: boolean;
  onActivate: (i: number) => void;
}) {
  const titleId = `work-${project.id}-title`;

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease, delay: index * 0.08 }}
      className={cn(
        "relative min-w-0 transition-[flex-grow] duration-[900ms] ease-[var(--ease)]",
        active ? "grow-[5]" : "grow",
      )}
      style={{ flexBasis: 0 }}
    >
      <Link
        href={project.href}
        aria-labelledby={titleId}
        aria-describedby={`work-${project.id}-summary`}
        onMouseEnter={() => onActivate(index)}
        onFocus={() => onActivate(index)}
        className="group/panel relative block h-full overflow-hidden rounded-[1.25rem] bg-char-2"
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1024px) 62vw, 100vw"
          quality={84}
          className={cn(
            "object-cover transition-[scale,filter] duration-[1.4s] ease-[var(--ease)]",
            active ? "scale-100 saturate-100" : "scale-[1.12] saturate-[0.4] brightness-[0.55]",
          )}
        />

        {/* Grade */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-char via-char/30 to-char/10" />
        <div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-inset transition-[box-shadow] duration-700",
            active ? "ring-ember/35" : "ring-paper/10",
          )}
        />

        {/* Number, always visible */}
        <span
          className={cn(
            "absolute top-5 left-5 text-[0.75rem] font-medium tracking-[0.18em] tabular-nums transition-colors duration-500",
            active ? "text-ember" : "text-paper/60",
          )}
        >
          {project.number}
        </span>

        {/* Collapsed: the category runs up the strip */}
        <span
          aria-hidden
          className={cn(
            capsDisplay,
            "absolute bottom-6 left-1/2 -translate-x-1/2 rotate-180 text-[1.6rem] whitespace-nowrap text-paper/80 transition-opacity duration-500 [writing-mode:vertical-rl]",
            active ? "opacity-0" : "opacity-100 delay-300",
          )}
        >
          {project.category}
        </span>

        {/* Expanded: arrow + copy */}
        <span
          aria-hidden
          className={cn(
            "absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-ember text-char transition-[opacity,scale,rotate] duration-500 ease-[var(--ease)] group-hover/panel:rotate-45",
            active ? "scale-100 opacity-100 delay-200" : "scale-50 opacity-0",
          )}
        >
          <ArrowUpRight className="size-5" />
        </span>

        <div
          className={cn(
            "absolute inset-x-0 bottom-0 p-7 transition-[opacity,translate] duration-700 ease-[var(--ease)] xl:p-9",
            active ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-6 opacity-0",
          )}
        >
          <p className="flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.18em] text-paper/80 uppercase">
            <span className="size-1.5 rounded-full bg-ember" />
            {project.category} · Concept
          </p>
          <h3
            id={titleId}
            className={cn(capsDisplay, "mt-3 max-w-[16ch] text-[clamp(2rem,3.2vw,3.25rem)] text-paper")}
          >
            {project.title}
          </h3>
          <div className="mt-4 flex items-end justify-between gap-8">
            <p id={`work-${project.id}-summary`} className="max-w-[44ch] text-body text-paper/70">
              {project.summary}
            </p>
            <p className="hidden max-w-[22ch] text-right text-small text-paper/45 xl:block">{project.disciplines}</p>
          </div>
        </div>
      </Link>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ */
/* Rail: swipeable cards (mobile / tablet)                            */
/* ------------------------------------------------------------------ */

function Rail() {
  const track = useRef<HTMLOListElement>(null);
  const { scrollXProgress } = useScroll({ container: track });

  return (
    <div>
      <ol
        ref={track}
        aria-label="Selected projects"
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 pb-2 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {portfolio.map((p, i) => (
          <motion.li
            key={p.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease, delay: Math.min(i, 3) * 0.08 }}
            className="w-[84%] shrink-0 snap-start sm:w-[60%] md:w-[46%]"
          >
            <Link href={p.href} className="group/card relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-char-2">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes="(min-width: 768px) 46vw, (min-width: 640px) 60vw, 84vw"
                quality={78}
                className="object-cover transition-transform duration-700 ease-[var(--ease)] group-hover/card:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-char via-char/25 to-transparent" />
              <span className="absolute top-4 left-4 text-[0.75rem] font-medium tracking-[0.18em] text-ember tabular-nums">
                {p.number}
              </span>
              <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-paper text-char transition-[background-color,rotate] duration-500 group-hover/card:rotate-45 group-hover/card:bg-ember">
                <ArrowUpRight aria-hidden className="size-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 block p-5">
                <span className="flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.18em] text-paper/75 uppercase">
                  <span className="size-1.5 rounded-full bg-ember" />
                  {p.category} · Concept
                </span>
                <span className={cn(capsDisplay, "mt-2 block text-[1.85rem] text-paper")}>{p.title}</span>
                <span className="mt-2 block text-small text-paper/65">{p.summary}</span>
              </span>
            </Link>
          </motion.li>
        ))}
      </ol>

      <div aria-hidden className="mt-6 flex items-center gap-4">
        <span className="text-[0.7rem] font-medium tracking-[0.2em] text-paper/50 uppercase">Swipe</span>
        <span className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-paper/12">
          <motion.span style={{ scaleX: scrollXProgress }} className="absolute inset-0 origin-left rounded-full bg-ember" />
        </span>
        <span className="text-[0.7rem] font-medium tracking-[0.2em] text-paper/50 tabular-nums">
          {String(portfolio.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

/**
 * Selected work: four studio concepts in one compact band. On desktop the
 * projects sit side by side as an expanding gallery: the one under the pointer
 * (or focus) opens wide, the rest fold into slim strips. Smaller screens get a
 * swipeable rail.
 */
export function SelectedWork() {
  const section = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const [active, setActive] = useState(0);

  // A broad ember light crosses the section with the reader.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const lightY = useTransform(scrollYProgress, [0, 1], reduce ? ["40%", "40%"] : ["-10%", "120%"]);

  return (
    <section
      ref={section}
      id="work"
      aria-labelledby="work-title"
      className="relative isolate overflow-hidden bg-char py-20 text-paper md:py-24 lg:py-28"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ y: lightY }}
          className="absolute top-0 left-[-25%] size-[80vw] max-w-[70rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.08),transparent)]"
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-paper/10 to-transparent" />
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      </div>

      <div className="container-site">
        {/* ---------- Introduction ---------- */}
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-paper/70 uppercase"
            >
              <span className="size-2 rounded-full bg-ember" />
              Selected work <span className="text-paper/35">/</span> 2026
            </motion.p>

            <h2 id="work-title" className={cn(capsDisplay, "mt-5", sectionHeading)}>
              <RisingWords text="Good ideas deserve" />
              <RisingWords text="great execution." accent={["great", "execution."]} delay={0.12} />
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="lg:col-span-5 lg:pb-2"
          >
            <p className="max-w-[40ch] text-body text-paper/70 lg:ml-auto">
              A selection of creative thinking, digital experiences and technology built to make brands stand out.
            </p>
            <p className="mt-3 max-w-[40ch] text-small text-paper/40 lg:ml-auto">
              Every project shown is a studio concept. Client work is shared on request.
            </p>
          </motion.div>
        </header>

        {/* ---------- Expanding gallery (desktop) ---------- */}
        <ol
          aria-label="Selected projects"
          className="mt-12 hidden h-[clamp(28rem,64vh,36rem)] gap-3 lg:flex xl:gap-4"
        >
          {portfolio.map((p, i) => (
            <Panel key={p.id} project={p} index={i} active={active === i} onActivate={setActive} />
          ))}
        </ol>

        {/* ---------- Rail (mobile / tablet) ---------- */}
        <div className="mt-10 md:mt-12 lg:hidden">
          <Rail />
        </div>

        {/* ---------- View all ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease }}
          className="mt-12 flex flex-col items-start gap-6 border-t border-paper/10 pt-8 md:mt-14 md:flex-row md:items-center md:justify-between"
        >
          <p className="max-w-[40ch] text-body text-paper/60">
            More concepts across branding, web, content, video and apps, each with the thinking behind it.
          </p>
          <Magnetic strength={0.25}>
            <Link
              href="/work"
              className="group/all relative isolate flex items-center gap-4 overflow-hidden rounded-full border border-paper/20 py-2.5 pr-2.5 pl-7 transition-colors duration-500 ease-[var(--ease)] before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:rounded-full before:bg-ember before:transition-transform before:duration-700 before:ease-[var(--ease)] hover:border-ember hover:text-char hover:before:scale-x-100"
            >
              <span className={cn(capsDisplay, "text-[clamp(1.25rem,2vw,1.6rem)] whitespace-nowrap")}>View all projects</span>
              <span className="grid size-11 place-items-center rounded-full bg-ember text-char transition-[background-color,color,rotate] duration-500 ease-[var(--ease)] group-hover/all:rotate-45 group-hover/all:bg-char group-hover/all:text-ember">
                <ArrowUpRight aria-hidden className="size-5" />
              </span>
            </Link>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
