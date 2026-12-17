import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { reveal } from "@/lib/reveal";
import { sectionHeading } from "@/lib/type-scale";

/** Each row fills with charcoal from its baseline on hover (the site's "rise" verb). */
const row =
  "group relative isolate flex items-center justify-between gap-6 border-t border-char/20 py-5 md:py-6 " +
  "before:absolute before:inset-x-[-1.25rem] before:inset-y-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-char before:transition-transform before:duration-500 before:ease-[var(--ease)] " +
  "hover:text-paper hover:before:scale-y-100 focus-visible:text-paper focus-visible:before:scale-y-100 transition-colors duration-500 ease-[var(--ease)] md:before:inset-x-[-1.5rem]";
const value = "hero-type text-[clamp(1.9rem,6.5vw,4rem)]";
const label = "text-[0.6875rem] font-medium tracking-[0.2em] uppercase opacity-70";

function RowArrow() {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-current/30 transition-[background-color,border-color,color] duration-500 ease-[var(--ease)] group-hover:border-ember group-hover:bg-ember group-hover:text-char md:size-14">
      <ArrowUpRight
        aria-hidden
        className="size-5 transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </span>
  );
}

/** Closing band on the ember field: talk to us by phone, WhatsApp or the contact page. */
export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-title" className="field-ember on-ember overflow-hidden py-24 lg:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.2em] uppercase" {...reveal(0)}>
            <span aria-hidden className="size-2 rounded-full bg-char" />
            Start a conversation
          </p>
          <h2 id="contact-cta-title" className={`hero-type mt-6 ${sectionHeading}`} {...reveal(1)}>
            Talk to us.
          </h2>
          <p className="mt-6 max-w-[30ch] text-lead" {...reveal(2)}>
            A digital marketing and creative agency based in {site.location}.
          </p>
        </div>

        <ul className="border-b border-char/20 lg:col-span-7 lg:col-start-6">
          <li {...reveal(1)}>
            <a href={site.phone.href} className={row}>
              <span className="grid gap-2">
                <span className={label}>Call</span>
                <span className={value}>{site.phone.display}</span>
              </span>
              <RowArrow />
            </a>
          </li>
          <li {...reveal(2)}>
            <a
              href={whatsappLink("Hi Wedigiting, I'd like to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className={row}
            >
              <span className="grid gap-2">
                <span className={label}>Message</span>
                <span className={value}>
                  WhatsApp us<span className="sr-only"> (opens in a new tab)</span>
                </span>
              </span>
              <RowArrow />
            </a>
          </li>
          <li {...reveal(3)}>
            <Link href="/contact" className={row}>
              <span className="grid gap-2">
                <span className={label}>Write</span>
                <span className={value}>Say hello</span>
              </span>
              <RowArrow />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
