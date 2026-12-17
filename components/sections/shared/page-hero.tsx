"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { RisingWords } from "@/components/motion/rising-words";
import { useCalm } from "@/components/motion/use-calm";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

type PageHeroProps = {
  /** Small caps label above the title. */
  eyebrow: string;
  /** One entry per line. */
  title: string[];
  /** Words set in ember (matched exactly, punctuation included). */
  accent?: string[];
  intro: string;
  image?: { src: string; alt: string; position?: string };
  /** Live artwork shown in the picture frame in place of `image`. */
  media?: React.ReactNode;
  children?: React.ReactNode;
  /** Full-bleed content set at the foot of the banner, outside the container. */
  footer?: React.ReactNode;
  /**
   * split (default): intro beside the picture. stacked: intro beside the title
   * on one baseline, the picture full width below.
   */
  layout?: "split" | "stacked";
};

/**
 * Inner-page opener in the home hero's voice: charcoal room, condensed caps
 * rising word by word, and one large picture that wipes in and drifts with
 * the scroll.
 */
export function PageHero({
  eyebrow,
  title,
  accent = [],
  intro,
  image,
  media,
  children,
  footer,
  layout = "split",
}: PageHeroProps) {
  const stacked = layout === "stacked";
  const ref = useRef<HTMLElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden bg-char pt-32 pb-20 text-paper md:pt-40 lg:pb-28"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_80%_0%,#1d1612_0%,#0e0d0c_60%)]" />
        <motion.div style={calm ? undefined : { y: glowY }} className="absolute -top-[30%] -right-[20%] size-[90vw] max-w-[70rem]">
          <div className="hero-glow size-full rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.16),rgb(255_90_31/0.04)_55%,transparent)]" />
        </motion.div>
        <div className="hero-guides absolute inset-0 hidden lg:block" />
        <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      </div>

      <div className={cn("container-site", stacked && "grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-10")}>
        <div className={cn(stacked && "lg:col-span-7")}>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-paper/70 uppercase"
        >
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-60 motion-reduce:hidden" />
            <span className="relative size-2 rounded-full bg-ember" />
          </span>
          {eyebrow}
        </motion.p>

        <h1
          id="page-title"
          className="hero-type mt-6 text-[clamp(2.4rem,10vw,3.5rem)] md:text-[clamp(3.5rem,7vw,4.75rem)] lg:text-[min(5.4vw,6rem)]"
        >
          {title.map((line, i) => (
            <RisingWords key={line} text={line} accent={accent} delay={0.2 + i * 0.12} />
          ))}
        </h1>
        </div>

        <div
          className={cn(
            stacked
              ? "contents"
              : "mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-10",
          )}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.6 }}
            className={stacked ? "lg:col-span-5 lg:col-start-8 lg:pt-[2.6rem]" : "lg:col-span-4"}
          >
            <p className="max-w-[38ch] text-lead text-paper/75">{intro}</p>
            {children && (
              <div className={cn("border-t border-paper/10", stacked ? "mt-6 pt-6" : "mt-8 pt-8")}>{children}</div>
            )}
          </motion.div>

          <motion.div
            initial={{ clipPath: "inset(12% 10% 12% 10%)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            transition={{ duration: 1.5, ease, delay: 0.35 }}
            className={cn(
              "relative aspect-[16/11] overflow-hidden bg-char-2 sm:aspect-[16/10]",
              stacked ? "mt-2 sm:aspect-[16/9] lg:col-span-12 lg:mt-8 lg:aspect-[2/1]" : "lg:col-span-8",
            )}
          >
            {media ? (
              media
            ) : image ? (
              <>
                <motion.div style={calm ? undefined : { y: artY }} className="absolute -inset-y-[10%] inset-x-0">
                  <motion.div
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2, ease, delay: 0.35 }}
                    className="relative size-full"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      preload
                      fetchPriority="high"
                      sizes="(min-width: 1024px) 62vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: image.position ?? "50% 50%" }}
                    />
                  </motion.div>
                </motion.div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/50 via-transparent to-transparent" />
              </>
            ) : null}
          </motion.div>
        </div>
      </div>
      {footer}
    </section>
  );
}
