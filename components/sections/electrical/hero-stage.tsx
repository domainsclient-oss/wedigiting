"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useCalm } from "@/components/motion/use-calm";
import { electricalWidgets } from "./electrical-widgets";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Banner artwork for a service page: the service's photo filling the hero
 * frame, with its live panel (the same one its chapter used on the old
 * overview) playing over the lower corner.
 */
export function HeroStage({ slug, image }: { slug: string; image: { src: string; alt: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const inView = useInView(ref, { amount: 0.3 });
  const Widget = electricalWidgets[slug];

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ["0%", "0%"] : ["0%", "14%"]);

  return (
    <div ref={ref} className="group absolute inset-0">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[10%]">
        <motion.div
          initial={{ scale: calm ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: calm ? 0 : 2, ease, delay: 0.35 }}
          className="relative size-full"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="(min-width: 1024px) 64vw, 100vw"
            className="object-cover brightness-[0.72] saturate-[0.85]"
          />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/75 via-char/10 to-transparent" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_60%_at_100%_100%,rgb(255_90_31/0.22),transparent)]"
      />
      {["top-4 left-4 border-t border-l", "top-4 right-4 border-t border-r"].map((c) => (
        <span key={c} aria-hidden className={`absolute size-5 border-paper/50 ${c}`} />
      ))}
      <div aria-hidden className="absolute inset-0 ring-1 ring-paper/10 ring-inset" />

      {Widget && (
        <motion.div
          aria-hidden
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: calm ? 0 : 1, ease, delay: calm ? 0 : 1.1 }}
          className="absolute right-3 bottom-3 z-10 origin-bottom-right scale-[0.7] sm:right-6 sm:bottom-6 sm:scale-90 lg:scale-100"
        >
          <Widget run={inView && !calm} />
        </motion.div>
      )}
    </div>
  );
}
