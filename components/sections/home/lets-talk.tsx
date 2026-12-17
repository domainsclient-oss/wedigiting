"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { capsDisplay, RisingWords } from "@/components/motion/rising-words";
import { useCalm } from "@/components/motion/use-calm";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { BriefSignal } from "@/components/sections/home/brief-signal";
import { SocialIcon } from "@/components/layout/social-icon";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/lib/type-scale";

const ease = [0.16, 1, 0.3, 1] as const;

const rise = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
} as const;

/** The home page's closing chapter: a statement on the left, the enquiry on the right. */
export function LetsTalk() {
  const ref = useRef<HTMLElement>(null);
  const calm = useCalm();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-12%", "18%"]);

  const details = [
    { icon: Mail, label: "Email", value: site.email.display, href: site.email.href },
    { icon: Phone, label: "Call", value: site.phone.display, href: site.phone.href },
    { icon: MapPin, label: "Office", value: site.location },
  ];

  return (
    <section
      ref={ref}
      id="contact"
      aria-labelledby="lets-talk-title"
      className="relative isolate overflow-hidden bg-char py-28 text-paper lg:py-40"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_15%_10%,#1d1612_0%,#0e0d0c_60%)]" />
        <motion.div style={calm ? undefined : { y: glowY }} className="absolute top-[8%] -left-[22%] size-[80vw] lg:size-[52vw]">
          <motion.div
            className="size-full rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.16),rgb(255_90_31/0.04)_55%,transparent)]"
            animate={calm ? undefined : { x: ["0%", "6%", "-3%", "0%"], y: ["0%", "-4%", "5%", "0%"], scale: [1, 1.06, 0.97, 1] }}
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        <motion.div
          className="absolute -right-[18%] -bottom-[25%] size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(255_122_69/0.09),transparent)] lg:size-[46vw]"
          animate={calm ? undefined : { x: ["0%", "-5%", "3%", "0%"], y: ["0%", "4%", "-3%", "0%"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      </div>

      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-16">
        {/* ---------- Statement ---------- */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.p
            {...rise}
            transition={{ duration: 0.9, ease }}
            className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-paper/70 uppercase"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-60 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-ember" />
            </span>
            Let&apos;s connect
          </motion.p>

          <h2
            id="lets-talk-title"
            className={cn(
              capsDisplay,
              "mt-7",
              sectionHeading,
              // Sized so "Let's make it happen." (about 9.6em wide) holds one line in its column.
              "text-[clamp(1.75rem,8.5vw,3.5rem)] lg:text-[clamp(2.75rem,4.3vw,3.9rem)]",
            )}
          >
            <RisingWords text="Have a big idea?" />
            <RisingWords text="Let's make it happen." accent={["happen."]} delay={0.18} />
          </h2>

          <motion.p
            {...rise}
            transition={{ duration: 0.9, ease, delay: 0.35 }}
            className="mt-8 max-w-[40ch] text-lead text-paper/75"
          >
            Great things start with a conversation. Tell us what you&apos;re imagining, and let&apos;s explore
            what&apos;s possible.
          </motion.p>

          {/* Artwork: a brief sent to the Wedigiting team, the same act as the form beside it */}
          {/* The figure stays observable; its contents are what rise into view
              (a fully clipped element never counts as intersecting). */}
          <motion.figure
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.25 }}
            className="relative mt-12 aspect-[16/11] sm:aspect-[16/9] lg:mt-14 lg:aspect-[16/10]"
          >
            <motion.div
              variants={{
                hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.3, ease } },
              }}
              className="absolute inset-0 overflow-hidden bg-char-2"
            >
            <BriefSignal />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 hidden items-center sm:flex justify-end gap-4 p-4 text-[0.6875rem] tracking-[0.18em] text-paper/70 uppercase md:p-5">
              <span className="flex items-center gap-3 whitespace-nowrap">
                From first message to launch
                <span aria-hidden className="hidden h-px w-8 bg-ember sm:block" />
              </span>
            </figcaption>
            </motion.div>
          </motion.figure>

          {/* Direct lines */}
          <motion.div
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.08 } } }}
            className="mt-12"
          >
            {/* One row on tablet and up: label over value, split by hairlines */}
            <ul className="grid gap-4 border-y border-paper/10 py-6 sm:grid-cols-[auto_auto_auto] sm:justify-between sm:gap-0">
              {details.map(({ icon: Icon, label, value, href }, i) => (
                <motion.li
                  key={label}
                  variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
                  className={cn(
                    "flex items-baseline gap-4 sm:flex-col sm:gap-2",
                    i > 0 && "sm:border-l sm:border-paper/10 sm:pl-6 lg:pl-4 xl:pl-8",
                  )}
                >
                  <span className="flex w-20 shrink-0 items-center gap-2 text-[0.6875rem] tracking-[0.18em] text-paper/45 uppercase sm:w-auto">
                    <Icon className="size-3.5 shrink-0 text-ember" aria-hidden />
                    {label}
                  </span>
                  {href ? (
                    <a
                      href={href}
                      className="group inline-flex items-center gap-1.5 text-[1rem] whitespace-nowrap lg:text-[0.9375rem] text-paper transition-colors duration-300 hover:text-ember xl:text-[1.0625rem]"
                    >
                      {value}
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 opacity-0 transition-[opacity,translate] duration-300 ease-[var(--ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </a>
                  ) : (
                    <span className="text-[1rem] whitespace-nowrap text-paper lg:text-[0.9375rem] xl:text-[1.0625rem]">{value}</span>
                  )}
                </motion.li>
              ))}
            </ul>

            <motion.div
              variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: 0.8 } } }}
              className="mt-6 flex items-center justify-between gap-6"
            >
              <p className="text-[0.6875rem] tracking-[0.18em] text-paper/45 uppercase">Follow us</p>
            <ul
              aria-label="Wedigiting on social media"
              className="flex gap-3"
            >
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="group relative isolate flex size-12 items-center justify-center overflow-hidden rounded-full border border-paper/20 text-paper transition-colors duration-500 ease-[var(--ease)] before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-ember before:transition-transform before:duration-500 before:ease-[var(--ease)] hover:border-ember hover:text-char hover:before:scale-y-100"
                  >
                    <SocialIcon name={s.icon} className="size-[1.05rem]" />
                  </a>
                </li>
              ))}
            </ul>
            </motion.div>
          </motion.div>
        </div>

        {/* ---------- Enquiry ---------- */}
        <div className="lg:col-span-6 lg:pt-3 xl:col-span-5 xl:col-start-8">
          <div className="lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.1, ease }}
              className="relative border border-paper/10 bg-char-2/70 p-6 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8)] backdrop-blur-md sm:p-9 xl:p-11"
            >
              {/* Ember edge that draws in along the top of the panel */}
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease, delay: 0.3 }}
                className="absolute inset-x-0 -top-px h-0.5 origin-left bg-ember"
              />
              <EnquiryForm />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
