"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import type { Service } from "@/lib/services";
import { useCalm } from "@/components/motion/use-calm";
import { serviceWidgets } from "./service-widgets";
import { electricalWidgets } from "@/components/sections/electrical/electrical-widgets";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * A service's picture with a live scene floating over its inner corner: the
 * photo sets the mood, the panel acts out what the service does. The panel
 * plays only while the stage is on screen.
 */
export function ServiceStage({ service, flip }: { service: Pick<Service, "slug" | "image">; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const inView = useInView(ref, { amount: 0.35 });
  const run = inView && !calm;
  const Widget = serviceWidgets[service.slug] ?? electricalWidgets[service.slug];

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ["0%", "0%"] : ["-6%", "6%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [28, -28]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      className="group relative pb-14 lg:pb-10"
    >
      {/* Picture: clip-reveals upward, drifts against the scroll. The wrapper
          watches the viewport; a fully clipped element never counts as visible. */}
      <motion.div
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: calm ? 0 : 1.3, ease } },
        }}
        className="relative aspect-[5/4] overflow-hidden bg-char-3"
      >
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%]">
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover brightness-[0.78] saturate-[0.85] transition-[scale,filter] duration-[1.6s] ease-[var(--ease)] group-hover:scale-[1.04] group-hover:brightness-90"
          />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/70 via-char/10 to-transparent" />
        <div
          aria-hidden
          className={cn(
            "absolute inset-0",
            flip
              ? "bg-[radial-gradient(70%_60%_at_0%_100%,rgb(255_90_31/0.22),transparent)]"
              : "bg-[radial-gradient(70%_60%_at_100%_100%,rgb(255_90_31/0.22),transparent)]",
          )}
        />
        {/* Corner marks */}
        {["top-4 left-4 border-t border-l", "top-4 right-4 border-t border-r"].map((c) => (
          <span key={c} aria-hidden className={cn("absolute size-5 border-paper/50", c)} />
        ))}
        <div aria-hidden className="absolute inset-0 ring-1 ring-paper/10 ring-inset" />
      </motion.div>

      {/* Live panel over the inner corner */}
      {Widget && (
        <motion.div
          aria-hidden
          style={{ y: panelY }}
          className={cn(
            "absolute bottom-0 z-10 origin-bottom scale-[0.78] sm:scale-100",
            flip ? "left-3 origin-bottom-left sm:left-6 lg:-left-10" : "right-3 origin-bottom-right sm:right-6 lg:-right-10",
          )}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              shown: { opacity: 1, y: 0, transition: { duration: calm ? 0 : 1, ease, delay: calm ? 0 : 0.6 } },
            }}
          >
            <Widget run={run} />
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
