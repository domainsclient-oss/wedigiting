import { RisingWords } from "@/components/motion/rising-words";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/lib/type-scale";

/*
 * Server-safe pieces of the home page's design language, shared by the inner
 * pages. The display face is the global `.hero-type` class (Archivo condensed
 * caps): `capsDisplay` lives in a client module, so Server Components cannot
 * read its value.
 */

/** Small tracked caps label with an ember dot, as on the home sections. */
export function Eyebrow({ children, className, step = 0 }: { children: React.ReactNode; className?: string; step?: number }) {
  return (
    <p
      className={cn("flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-paper/70 uppercase", className)}
      {...reveal(step)}
    >
      <span aria-hidden className="size-2 shrink-0 rounded-full bg-ember" />
      {children}
    </p>
  );
}

/** Caps headline whose lines rise word by word; `accent` words are set in ember. */
export function CapsHeading({
  id,
  lines,
  accent = [],
  as: Tag = "h2",
  className,
}: {
  id?: string;
  lines: string[];
  accent?: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag id={id} className={cn("hero-type", className)}>
      {lines.map((line, i) => (
        <RisingWords key={line} text={line} accent={accent} delay={i * 0.12} />
      ))}
    </Tag>
  );
}

/** Section opener: eyebrow, rising caps headline and an optional lead beside it. */
export function SectionIntro({
  id,
  eyebrow,
  lines,
  accent,
  lead,
  className,
}: {
  id: string;
  eyebrow: string;
  lines: string[];
  accent?: string[];
  lead?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
      <div className={lead ? "lg:col-span-7" : "lg:col-span-10"}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <CapsHeading
          id={id}
          lines={lines}
          accent={accent}
          className={cn("mt-6", sectionHeading)}
        />
      </div>
      {lead && (
        <div className="max-w-[42ch] text-lead text-paper/70 lg:col-span-4 lg:col-start-9 lg:pb-2" {...reveal(2)}>
          {lead}
        </div>
      )}
    </header>
  );
}

/** Background for a charcoal chapter: one soft ember glow, grain and a hairline seam. */
export function Atmosphere({ glow = "right" }: { glow?: "left" | "right" | "none" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {glow !== "none" && (
        <div
          className={cn(
            "absolute top-[10%] size-[80vw] max-w-[64rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.09),transparent)]",
            glow === "right" ? "-right-[25%]" : "-left-[25%]",
          )}
        />
      )}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-paper/10 to-transparent" />
      <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
    </div>
  );
}

/** Index number set in a quiet tabular figure, e.g. 03 / 11. */
export function Index({ n, of, className }: { n: number; of?: number; className?: string }) {
  const pad = (v: number) => String(v).padStart(2, "0");
  return (
    <span className={cn("text-small font-medium tracking-[0.12em] tabular-nums", className)}>
      <span className="text-ember">{pad(n)}</span>
      {of !== undefined && <span className="text-paper/35"> / {pad(of)}</span>}
    </span>
  );
}
