"use client";

import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The display voice shared by the home sections: Archivo, condensed caps.
 * line-height is an arbitrary property so tailwind-merge keeps it beside a text-[size] class.
 */
export const capsDisplay =
  "font-[family-name:var(--font-archivo)] font-extrabold uppercase tracking-[-0.02em] [line-height:0.92] [font-variation-settings:'wdth'_78]";

const parent: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.06 } } };
const child: Variants = { hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: 1, ease } } };

/**
 * A line whose words rise from their baselines when it scrolls into view.
 * Pass `accent` words to set them in ember. Reduced motion is handled by
 * the app-wide MotionConfig.
 */
export function RisingWords({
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
      variants={
        delay ? { hidden: {}, shown: { transition: { staggerChildren: 0.06, delayChildren: delay } } } : parent
      }
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
          <motion.span variants={child} className={cn("inline-block", accent.includes(w) && "text-ember")}>
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}
