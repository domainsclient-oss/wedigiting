import type { Metadata } from "next";
import Link from "next/link";
import { LinkButton } from "@/components/ui/link-button";
import { Atmosphere, CapsHeading } from "@/components/sections/shared/editorial";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="nf-title"
      className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-char pt-32 pb-16 text-paper lg:pb-24"
    >
      <Atmosphere glow="right" />
      {/* Oversized outline numeral behind the message */}
      <p
        aria-hidden
        className="hero-type pointer-events-none absolute -top-[0.08em] right-[-0.04em] text-[clamp(10rem,42vw,36rem)] text-transparent [-webkit-text-stroke:1px_rgb(239_238_234/0.12)] select-none"
      >
        404
      </p>

      <div className="container-site">
        {/* No data-reveal here: this page can hydrate after the reveal observer has
            already marked its nodes, which React reports as an attribute mismatch. */}
        <p className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-paper/70 uppercase">
          <span aria-hidden className="size-2 rounded-full bg-ember" />
          Error 404
        </p>
        <CapsHeading
          as="h1"
          id="nf-title"
          lines={["This page sank", "below the line."]}
          accent={["line."]}
          className="mt-6 text-[clamp(2.75rem,12vw,5rem)] md:text-[clamp(4.5rem,9vw,7rem)] lg:text-[min(8vw,8.5rem)]"
        />
        <p className="mt-8 max-w-[40ch] text-lead text-paper/70">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Start again from the home page, or tell us
          what you were after.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <LinkButton href="/" variant="ember" size="lg">
            Back to home
          </LinkButton>
          <Link href="/contact" className="link-line text-body font-medium decoration-ember">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
