import Link from "next/link";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

/** A flat highlighter mark in one of the palette colours. */
export function Mark({ tone, children }: { tone: "char" | "paper" | "deep"; children: React.ReactNode }) {
  return (
    <mark
      className={cn(
        "px-[0.12em] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]",
        tone === "char" && "bg-char text-paper",
        tone === "paper" && "bg-paper text-char",
        tone === "deep" && "bg-ember-ink text-paper",
      )}
    >
      {children}
    </mark>
  );
}

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="field-ember chapter">
      <div className="container-site">
        <h2 id="about-title" className="head" {...reveal(0)}>
          Who we are
        </h2>
        <div
          className="mt-12 text-lead leading-[1.22] md:mt-16 text-pretty lg:columns-2 lg:gap-12"
          {...reveal(1)}
        >
          <p>
            <strong className="font-semibold">Wedigiting</strong> is a digital marketing and creative agency in{" "}
            <Mark tone="char">Chennai</Mark>. We started with a simple conviction: marketing works best when{" "}
            <Mark tone="paper">creativity and strategy</Mark> sit at the same table. Too many businesses end up
            choosing between an agency that makes beautiful things and one that chases numbers, so we set out to do
            both. Today <Mark tone="deep">one team</Mark> handles search, social media, content, branding, video,
            graphics, websites, <Mark tone="paper">mobile apps</Mark> and reporting, which keeps your brand consistent everywhere
            it shows up. We listen first, plan around <Mark tone="char">your goals</Mark>, craft the details and keep
            measuring after launch, so you always know what we did, what changed and what comes next.
          </p>
          <p className="mt-6 lg:mt-4">
            <Link
              href="/contact"
              className="bg-char px-[0.12em] text-paper [box-decoration-break:clone] underline decoration-ember decoration-2 underline-offset-4 transition-colors duration-300 hover:bg-paper hover:text-char"
            >
              Tell us what you want to grow.
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
