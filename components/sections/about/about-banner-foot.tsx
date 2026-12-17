import { services } from "@/lib/services";
import { RisingWords } from "@/components/motion/rising-words";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

/** A four-point spark used between service names. */
function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("shrink-0", className)}>
      <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

/** One half of a tape; rendered twice so the loop is seamless. */
function TapeRun({ variant }: { variant: "ember" | "ghost" }) {
  return (
    <div className="flex shrink-0 items-center">
      {services.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.slug} className="flex items-center">
            {variant === "ember" ? (
              <span className="flex items-center gap-[0.35em] px-[0.6em]">
                <Icon aria-hidden strokeWidth={2.25} className="size-[0.7em] shrink-0" />
                {s.title}
              </span>
            ) : (
              <span className="text-outline px-[0.6em]">{s.title}</span>
            )}
            <Spark className={cn("size-[0.45em]", variant === "ember" ? "text-char" : "text-ember")} />
          </div>
        );
      })}
    </div>
  );
}

/**
 * About banner foot: a two-line manifesto, then two crossed tapes carrying
 * the nine services, sliding in opposite directions.
 */
export function AboutBannerFoot() {
  return (
    <div className="mt-24 lg:mt-36">
      {/* ---------- Manifesto ---------- */}
      <figure className="container-site grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <figcaption className="flex items-center gap-4 lg:col-span-3 lg:pb-3" {...reveal(0)}>
          <span aria-hidden className="h-px w-10 bg-ember" />
          <span className="text-[0.75rem] font-medium tracking-[0.2em] text-paper/60 uppercase">What we believe</span>
        </figcaption>
        <blockquote className="relative lg:col-span-9">
          <span
            aria-hidden
            className="hero-type pointer-events-none absolute -top-[0.42em] -left-[0.08em] text-[clamp(6rem,14vw,13rem)] leading-none text-ember/15 select-none"
          >
            &ldquo;
          </span>
          <p className="relative text-[clamp(1.5rem,0.6rem+2.2vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.035em] [font-variation-settings:'wdth'_88]">
            <RisingWords text="We don’t just make brands look good —" className="text-paper/90 sm:whitespace-nowrap" />
            <RisingWords
              text="we make them impossible to ignore."
              accent={["impossible", "ignore."]}
              delay={0.12}
              className="sm:whitespace-nowrap"
            />
          </p>
        </blockquote>
      </figure>

      {/* ---------- Service tapes ---------- */}
      <h2 className="sr-only">Our services</h2>
      <ul className="sr-only">
        {services.map((s) => (
          <li key={s.slug}>{s.title}</li>
        ))}
      </ul>

      <div aria-hidden className="tapes relative mt-20 h-[11rem] select-none sm:h-[13rem] lg:mt-28 lg:h-[16rem]">
        {/* Back tape: outlined caps drifting right */}
        <div className="absolute top-1/2 left-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 rotate-[3deg] overflow-hidden border-y border-paper/10 bg-char-2/90 py-4 backdrop-blur-sm lg:py-5">
          <div className="marquee hero-type text-[clamp(1.75rem,4.2vw,3.75rem)]" data-dir="right" style={{ "--marquee-dur": "70s" } as React.CSSProperties}>
            <TapeRun variant="ghost" />
            <TapeRun variant="ghost" />
          </div>
        </div>

        {/* Front tape: solid ember, drifting left */}
        <div className="absolute top-1/2 left-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 -rotate-[2.5deg] overflow-hidden bg-ember py-4 text-char shadow-[0_30px_80px_-20px_rgb(255_90_31/0.45)] lg:py-5">
          <div className="marquee hero-type text-[clamp(1.75rem,4.2vw,3.75rem)]" style={{ "--marquee-dur": "55s" } as React.CSSProperties}>
            <TapeRun variant="ember" />
            <TapeRun variant="ember" />
          </div>
        </div>
      </div>
    </div>
  );
}
