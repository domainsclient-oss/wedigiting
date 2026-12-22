"use client";

import { Fragment, useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";
import { AnimatePresence, motion, useInView, useScroll, useTransform, type Variants } from "motion/react";
import { useCalm } from "@/components/motion/use-calm";
import { services, type Service } from "@/lib/services";
import { LinkButton } from "@/components/ui/link-button";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/lib/type-scale";

const ease = [0.16, 1, 0.3, 1] as const;

/** How long each service holds the stage before the next one takes over. */
const CYCLE_MS = 5200;

/** The display voice shared with the hero headline (Archivo, condensed caps). */
const caps =
  // line-height is an arbitrary property so tailwind-merge does not drop it next to a text-[size] class.
  "font-[family-name:var(--font-archivo)] font-extrabold uppercase tracking-[-0.02em] [line-height:0.92] [font-variation-settings:'wdth'_78]";

const wordParent: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } },
};
const wordChild: Variants = {
  hidden: { y: "110%" },
  shown: { y: "0%", transition: { duration: 1, ease } },
};

/** Words rise from their baselines when the line scrolls into view. */
function RisingWords({ text, accent, className }: { text: string; accent?: string; className?: string }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={cn("block", className)}
      variants={wordParent}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
    >
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            <motion.span variants={wordChild} className={cn("inline-block", accent === w && "text-ember")}>
              {w}
            </motion.span>
          </span>
          {/* The space sits outside the clipping box: a trailing space inside an inline-block collapses. */}
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Ticker: the nine services run across the section, filled / outline */
/* ------------------------------------------------------------------ */

function Ticker({ calm }: { calm: boolean }) {
  const run = services.map((s, i) => (
    <span key={s.slug} className="flex items-center">
      <span
        className={cn(caps, "px-5 text-[clamp(1.5rem,3vw,2.75rem)] md:px-8", i % 2 ? "text-outline" : "text-paper/90")}
      >
        {s.title}
      </span>
      <Asterisk
        aria-hidden
        className={cn("size-5 shrink-0 text-ember md:size-7", !calm && "orbit-spin")}
        style={{ ["--dur" as string]: "8s" }}
      />
    </span>
  ));

  return (
    <div aria-hidden className="relative overflow-hidden border-y border-paper/10 bg-char-2/60 py-4 md:py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-char to-transparent md:w-48" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-char to-transparent md:w-48" />
      <div
        className="marquee"
        style={{
          ["--marquee-dur" as string]: "70s",
          animation: calm ? "none" : undefined,
        }}
      >
        <div className="flex">{run}</div>
        <div className="flex">{run}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stage: the picture and detail of the active service (desktop)       */
/* ------------------------------------------------------------------ */

function Stage({ active, calm, running }: { active: number; calm: boolean; running: boolean }) {
  const service = services[active];
  const Icon = service.icon;
  const frame = useRef<HTMLDivElement>(null);

  // A soft ember spotlight follows the pointer across the picture.
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div
      ref={frame}
      onPointerMove={onPointerMove}
      className="group/stage relative h-full min-h-[32rem] overflow-hidden rounded-[1.25rem] bg-char-2 [--mx:70%] [--my:30%]"
    >
      {/* Warm the cache so every wipe lands on a decoded picture */}
      <div aria-hidden className="invisible absolute inset-0">
        {services.map((s) => (
          <Image key={s.slug} src={s.image.src} alt="" fill sizes="55vw" quality={80} className="object-cover" />
        ))}
      </div>

      <AnimatePresence initial={false}>
        <motion.div
          key={service.slug}
          initial={calm ? { opacity: 0 } : { clipPath: "inset(0% 0% 0% 100%)", zIndex: 2 }}
          animate={calm ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)", zIndex: 2 }}
          exit={{ zIndex: 1, opacity: 1, transition: { duration: 0.9 } }}
          transition={{ duration: calm ? 0.2 : 0.9, ease }}
          className="absolute inset-0"
        >
          <motion.div
            initial={calm ? false : { scale: 1.18, x: "4%" }}
            animate={calm ? { scale: 1.04, x: "0%" } : { scale: [1.18, 1.04, 1.1], x: ["4%", "0%", "-1.5%"] }}
            transition={calm ? { duration: 0 } : { duration: 1.6 + CYCLE_MS / 1000, times: [0, 0.25, 1], ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image src={service.image.src} alt="" fill sizes="55vw" quality={80} className="object-cover" />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Grade */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-char via-char/55 to-char/5" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-char/60 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-ember/10 mix-blend-soft-light" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(26rem_circle_at_var(--mx)_var(--my),rgb(255_90_31/0.22),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover/stage:opacity-100" />
      <div className="grain pointer-events-none absolute inset-0 z-10 opacity-[0.06] mix-blend-overlay" />

      {/* Viewfinder corners: a quiet frame that settles in on every change */}
      <div aria-hidden className="pointer-events-none absolute inset-5 z-20 xl:inset-6">
        {(["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"] as const).map(
          (c) => (
            <motion.span
              key={`${c}-${service.slug}`}
              initial={calm ? false : { opacity: 0, scale: 1.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease }}
              className={cn("absolute size-5 border-paper/45", c)}
            />
          ),
        )}
      </div>

      {/* Top bar: service icon and nine-step progress */}
      <div aria-hidden className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-6 p-9 xl:p-11">
        <div className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] uppercase">
          <span className="flex size-8 items-center justify-center rounded-full bg-ember/90 text-char">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={service.slug}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.35, ease }}
              >
                <Icon className="size-4" strokeWidth={1.9} />
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        <div className="flex w-[38%] max-w-56 gap-1">
          {services.map((s, i) => (
            <span key={s.slug} className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-paper/20">
              <motion.span
                key={i === active ? `on-${active}` : `off-${i}`}
                className="absolute inset-0 origin-left rounded-full bg-ember"
                initial={i === active && running && !calm ? { scaleX: 0 } : false}
                animate={{ scaleX: i <= active ? 1 : 0 }}
                transition={
                  i === active && running && !calm
                    ? { duration: CYCLE_MS / 1000, ease: "linear" }
                    : { duration: 0.4, ease }
                }
              />
            </span>
          ))}
        </div>
      </div>

      {/* Copy over the picture: title, one line, one action */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-9 xl:p-11">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={service.slug}
            initial="hidden"
            animate="shown"
            exit="gone"
            variants={{ shown: { transition: { staggerChildren: 0.07 } } }}
            className="flex items-end justify-between gap-8"
          >
            <div className="min-w-0">
              <div className="overflow-hidden">
                <motion.h3
                  variants={{
                    hidden: { y: "105%" },
                    shown: { y: "0%", transition: { duration: 0.75, ease } },
                    gone: { y: "-105%", transition: { duration: 0.3 } },
                  }}
                  className={cn(caps, "text-[clamp(2.25rem,3.6vw,3.75rem)] text-paper")}
                >
                  {service.title}
                </motion.h3>
              </div>
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
                  gone: { opacity: 0, transition: { duration: 0.2 } },
                }}
                className="mt-4 max-w-[42ch] text-body text-paper/70"
              >
                {service.summary}
              </motion.p>
            </div>

            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.6, rotate: -45 },
                shown: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.6, ease, delay: 0.1 } },
                gone: { opacity: 0, scale: 0.8, transition: { duration: 0.15 } },
              }}
              className="shrink-0"
            >
              <Link
                href={`/digital-marketing-services#${service.slug}`}
                aria-label={`Explore ${service.title}`}
                className="group/go relative grid size-16 place-items-center rounded-full bg-ember text-char transition-transform duration-500 ease-[var(--ease)] hover:scale-105"
              >
                <span
                  aria-hidden
                  className="absolute -inset-2 rounded-full border border-ember/40 transition-[inset,opacity] duration-500 ease-[var(--ease)] group-hover/go:-inset-3 group-hover/go:opacity-0"
                />
                <ArrowUpRight
                  aria-hidden
                  className="size-6 transition-transform duration-500 ease-[var(--ease)] group-hover/go:rotate-45"
                />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Index row: one compact line per service (desktop)                  */
/* ------------------------------------------------------------------ */

function IndexRow({
  service,
  index,
  active,
  running,
  calm,
  onActivate,
}: {
  service: Service;
  index: number;
  active: boolean;
  running: boolean;
  calm: boolean;
  onActivate: (i: number) => void;
}) {
  const Icon = service.icon;

  return (
    <motion.li
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease, delay: index * 0.045 }}
      className="relative"
    >
      <button
        type="button"
        onClick={() => onActivate(index)}
        aria-pressed={active}
        aria-controls="services-stage"
        className="group/row relative isolate flex w-full cursor-pointer items-center gap-4 rounded-xl px-4 py-3 text-left xl:py-3.5"
      >
        {/* Highlight that glides between rows */}
        {active && (
          <motion.span
            layoutId="svc-active"
            aria-hidden
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="absolute inset-0 -z-10 overflow-hidden rounded-xl border border-ember/25 bg-gradient-to-r from-ember/[0.14] via-ember/[0.05] to-transparent"
          >
            {/* Progress until the stage moves on */}
            {running && !calm && (
              <motion.span
                key={`p-${index}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-ember"
              />
            )}
          </motion.span>
        )}

        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-500",
            active ? "border-ember bg-ember text-char" : "border-paper/15 text-paper/50 group-hover/row:text-paper",
          )}
        >
          <Icon aria-hidden className="size-4" strokeWidth={1.8} />
        </span>

        <span
          className={cn(
            caps,
            "min-w-0 flex-1 truncate text-[clamp(1.25rem,1.7vw,1.7rem)] transition-[color,translate] duration-500 ease-[var(--ease)]",
            active ? "translate-x-1 text-paper" : "text-paper/40 group-hover/row:text-paper/75",
          )}
        >
          {service.title}
        </span>

        <ArrowUpRight
          aria-hidden
          className={cn(
            "size-5 shrink-0 transition-[opacity,translate,color] duration-500 ease-[var(--ease)]",
            active ? "translate-x-0 text-ember opacity-100" : "-translate-x-2 text-paper/50 opacity-0",
          )}
        />
      </button>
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
    <div className="lg:hidden">
      <ol
        ref={track}
        aria-label="Our services"
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 pb-2 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.li
              key={s.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease, delay: Math.min(i, 3) * 0.08 }}
              className="w-[82%] shrink-0 snap-start sm:w-[58%] md:w-[44%]"
            >
              <Link
                href={`/digital-marketing-services#${s.slug}`}
                className="group/card flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-paper/10 bg-char-2"
              >
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 768px) 44vw, (min-width: 640px) 58vw, 82vw"
                    quality={75}
                    className="object-cover transition-transform duration-700 ease-[var(--ease)] group-hover/card:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-char-2 via-char/20 to-transparent" />
                  <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border border-paper/20 bg-char/80 text-ember">
                    <Icon aria-hidden className="size-4" strokeWidth={1.7} />
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className={cn(caps, "block text-[1.75rem] text-paper")}>{s.title}</span>
                  <span className="mt-2 block flex-1 text-small text-paper/65">{s.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.75rem] font-medium tracking-[0.16em] text-ember uppercase">
                    Explore
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-500 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                    />
                  </span>
                </span>
              </Link>
            </motion.li>
          );
        })}
      </ol>

      {/* Swipe progress */}
      <div aria-hidden className="mt-6 flex items-center gap-4">
        <span className="text-[0.7rem] font-medium tracking-[0.2em] text-paper/50 uppercase">Swipe</span>
        <span className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-paper/12">
          <motion.span
            style={{ scaleX: scrollXProgress }}
            className="absolute inset-0 origin-left rounded-full bg-ember"
          />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

/**
 * "What we do": all nine services in roughly one screen. On desktop a compact
 * index sits beside a stage that wipes to the active service and cycles on its
 * own while the reader watches; hovering or focusing a row takes over. Smaller
 * screens get a swipeable rail of cards.
 */
export function ServicesShowcase() {
  const section = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const calm = useCalm();
  const inView = useInView(board, { amount: 0.45 });
  const running = inView && !calm;

  // Auto-advance the stage while the board is on screen. A click picks a service
  // and the loop carries on from there with a fresh interval.
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % services.length), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [active, running]);

  // A broad ember light travels down the section with the reader.
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
  const lightY = useTransform(scrollYProgress, [0, 1], calm ? ["40%", "40%"] : ["-20%", "120%"]);
  const lightX = useTransform(scrollYProgress, [0, 0.5, 1], calm ? ["0%", "0%", "0%"] : ["10%", "-25%", "15%"]);

  return (
    <section
      ref={section}
      id="services"
      aria-labelledby="services-title"
      className="relative isolate scroll-mt-0 overflow-hidden bg-char pb-20 text-paper md:pb-24 lg:pb-28"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ y: lightY, x: lightX }}
          className="absolute top-0 right-[-20%] size-[80vw] max-w-[70rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.09),transparent)]"
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-paper/10 to-transparent" />
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      </div>

      {/* ---------- Ticker (full bleed), sitting right under the hero banner ---------- */}
      <Ticker calm={calm} />

      <div className="container-site pt-16 md:pt-20 lg:pt-24">
        {/* ---------- Heading ---------- */}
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
              Our services
            </motion.p>
            <h2 id="services-title" className={cn(caps, "mt-5", sectionHeading)}>
              <RisingWords text="What we do." />
              <RisingWords text="Nine ways to grow." accent="grow." />
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.9, ease, delay: 0.2 }}
              className="max-w-[40ch] text-body text-paper/70 lg:ml-auto"
            >
              We combine strategy, creativity and technology to help brands build meaningful digital experiences and
              sustainable growth.
            </motion.p>
          </div>
        </header>

        {/* ---------- Board: index + stage (desktop) ---------- */}
        <div
          ref={board}
          className="mt-12 hidden gap-8 lg:grid lg:grid-cols-12 xl:gap-10"
        >
          <ol aria-label="Our services" className="order-2 flex flex-col justify-between lg:col-span-5">
            {services.map((s, i) => (
              <IndexRow
                key={s.slug}
                service={s}
                index={i}
                active={active === i}
                running={running}
                calm={calm}
                onActivate={setActive}
              />
            ))}
          </ol>

          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease }}
            id="services-stage"
            className="order-1 lg:col-span-7"
          >
            <Stage active={active} calm={calm} running={running} />
          </motion.div>
        </div>

        {/* ---------- Rail (mobile / tablet) ---------- */}
        <div className="mt-10 md:mt-12 lg:hidden">
          <Rail />
        </div>

        {/* ---------- Close ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease }}
          className="mt-12 flex flex-col gap-6 border-t border-paper/10 pt-8 md:mt-14 md:flex-row md:items-center md:justify-between lg:mt-4"
        >
          <p className={cn(caps, "text-[clamp(1.5rem,2.6vw,2.25rem)]")}>
            Not sure where to start? <span className="text-ember">Let&apos;s map it out.</span>
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/digital-marketing-services"
              className="group/all inline-flex items-center gap-2 text-body font-medium text-paper"
            >
              <span className="relative">
                All services
                <span className="absolute inset-x-0 -bottom-0.5 h-px bg-paper/30" />
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-ember transition-transform duration-500 ease-[var(--ease)] group-hover/all:origin-left group-hover/all:scale-x-100" />
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-500 ease-[var(--ease)] group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
              />
            </Link>
            <LinkButton href="/contact" size="lg" className="w-fit shrink-0 whitespace-nowrap">
              Plan your project
            </LinkButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
