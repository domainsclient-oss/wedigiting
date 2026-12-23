import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { SocialIcon } from "./social-icon";
import { LocalTime } from "./local-time";
import { RisingWords } from "@/components/motion/rising-words";
import { Magnetic } from "@/components/motion/magnetic";
import { SectionLink } from "@/components/ui/section-link";
import { site, whatsappLink, type NavItem } from "@/lib/site";
import { serviceGroups } from "@/lib/service-groups";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";
import { sectionHeading } from "@/lib/type-scale";
import { electricalServiceHref, electricalServices } from "@/lib/electrical-services";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const footerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Digital marketing, then each electrical service on its own page. */
const footerServices: NavItem[] = [
  { label: "Digital Marketing", href: "/digital-marketing-services" },
  ...electricalServices.map((s) => ({ label: s.title, href: electricalServiceHref(s) })),
];

const label = "text-[0.6875rem] font-medium tracking-[0.2em] text-paper/45 uppercase";

/** Nav-style link: an ember dash slides in ahead of the label on hover. */
const slideLink =
  "group inline-flex items-center text-body text-paper/75 transition-colors duration-300 hover:text-paper";
const dash =
  "mr-0 h-px w-0 bg-ember transition-[width,margin] duration-500 ease-[var(--ease)] group-hover:mr-3 group-hover:w-4 group-focus-visible:mr-3 group-focus-visible:w-4";

/** Oversized contact line: the underline draws in from the left on hover. */
const bigLink =
  "group relative inline-flex w-fit items-center gap-3 hero-type text-[clamp(1.25rem,2.2vw,1.75rem)] text-paper transition-colors duration-300 hover:text-ember after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-ember after:transition-transform after:duration-700 after:ease-[var(--ease)] hover:after:scale-x-100 focus-visible:after:scale-x-100";

export async function SiteFooter() {
  const year = await getYear();

  return (
    <footer className="relative isolate overflow-hidden bg-char text-paper">
      {/* Atmosphere: a low ember glow, and film grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-[40%] left-1/2 size-[120vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.16),rgb(255_90_31/0.04)_55%,transparent)] lg:size-[80vw]" />
        <div className="absolute -top-40 -right-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.07),transparent)]" />
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      </div>

      <div className="container-site pt-24 lg:pt-36">
        {/* ---------- Closing statement + round CTA ---------- */}
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <p className={cn(label, "flex items-center gap-3 text-ember")} {...reveal(0)}>
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-ember/70 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-ember" />
              </span>
              Get in touch
            </p>
            {/* .hero-type is the global Archivo caps voice; capsDisplay lives in a client module, so a
                Server Component cannot read its value. */}
            <h2 className={cn("hero-type mt-8", sectionHeading)}>
              <RisingWords text="Let's create" />
              <RisingWords text="something great." accent={["great."]} delay={0.15} />
            </h2>
            <p className="mt-8 max-w-[34ch] text-lead text-paper/65 md:max-w-none md:whitespace-nowrap" {...reveal(2)}>
              Have an idea in mind? We&apos;d love to hear about it.
            </p>
          </div>

          <div className="lg:col-span-3 lg:justify-self-end" {...reveal(3)}>
            <Magnetic strength={0.3} className="w-fit">
              <SectionLink
                href="/#contact"
                className="group relative isolate grid size-40 place-items-center overflow-hidden rounded-full bg-ember text-char transition-transform duration-700 ease-[var(--ease)] before:absolute before:inset-0 before:-z-10 before:scale-0 before:rounded-full before:bg-paper before:transition-transform before:duration-700 before:ease-[var(--ease)] hover:before:scale-100 focus-visible:before:scale-100 sm:size-48"
              >
                <span className="flex flex-col items-center gap-3 text-center text-[0.75rem] font-semibold tracking-[0.18em] uppercase">
                  <ArrowUpRight
                    aria-hidden
                    className="size-7 transition-transform duration-700 ease-[var(--ease)] group-hover:rotate-45"
                  />
                  Start a
                  <br />
                  project
                </span>
              </SectionLink>
            </Magnetic>
          </div>
        </div>

        {/* ---------- Contact + link columns ---------- */}
        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-14 border-t border-paper/10 pt-14 lg:mt-28 lg:grid-cols-12 lg:gap-10 lg:pt-20">
          <div className="col-span-2 lg:col-span-5" {...reveal(0)}>
            <p className={label}>Say hello</p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a href={site.email.href} className={bigLink}>
                {site.email.display}
              </a>
              <a href={site.phone.href} className={bigLink}>
                {site.phone.display}
              </a>
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-body text-paper/60">
              <span>{site.location}</span>
              <span aria-hidden className="size-1 rounded-full bg-paper/30" />
              <span>
                <span className="sr-only">Local time </span>
                <LocalTime />
              </span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink("Hi Wedigiting, I'd like to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-paper/20 px-5 text-small text-paper/80 transition-colors duration-300 hover:border-ember hover:text-paper"
              >
                <span className="size-1.5 rounded-full bg-[#25d366]" />
                WhatsApp us
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 transition-transform duration-500 ease-[var(--ease)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {site.socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="relative isolate grid size-11 place-items-center overflow-hidden rounded-full border border-paper/20 text-paper/80 transition-[border-color,color] duration-500 ease-[var(--ease)] before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-ember before:transition-transform before:duration-500 before:ease-[var(--ease)] hover:border-ember hover:text-char hover:before:scale-y-100"
                >
                  <SocialIcon name={s.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-labelledby="footer-nav" className="lg:col-span-2 lg:col-start-6" {...reveal(1)}>
            <h3 id="footer-nav" className={label}>
              Explore
            </h3>
            <ul className="mt-6 grid gap-3">
              {footerNav.map((item, i) => (
                <li key={item.href}>
                  <Link href={item.href} className={slideLink}>
                    <span aria-hidden className={dash} />
                    <span className="mr-3 text-[0.6875rem] text-paper/30 tabular-nums">0{i + 1}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3" {...reveal(2)}>
            <h3 className={label}>Practices</h3>
            <ul className="mt-6 grid gap-3">
              {serviceGroups.map((g) => (
                <li key={g.id}>
                  <SectionLink href="/#services" className={slideLink}>
                    <span aria-hidden className={dash} />
                    {g.title}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-services" className="col-span-2 lg:col-span-2" {...reveal(3)}>
            <h3 id="footer-services" className={label}>
              Services
            </h3>
            <ul className="mt-6 grid gap-3">
              {footerServices.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={slideLink}>
                    <span aria-hidden className={dash} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ---------- Wordmark ---------- */}
        <div aria-hidden className="relative mt-20 select-none lg:mt-28">
          <svg viewBox="0 0 1000 150" className="block w-full overflow-visible">
            <defs>
              <linearGradient id="footer-mark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="rgb(239 238 234)" stopOpacity="0.16" />
                <stop offset="1" stopColor="rgb(239 238 234)" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="138"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footer-mark)"
              stroke="rgb(239 238 234 / 0.12)"
              strokeWidth="0.6"
              className="hero-type text-[180px]"
            >
              {site.name}
            </text>
          </svg>
        </div>

        {/* ---------- Base line ---------- */}
        <div className="flex flex-col gap-5 border-t border-paper/10 py-7 text-small text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Logo />
          </div>
          <p>© {year} Wedigiting. All rights reserved.</p>
          <a
            href="#main"
            className="group inline-flex w-fit items-center gap-3 transition-colors duration-300 hover:text-paper"
          >
            Back to top
            <span className="grid size-9 place-items-center rounded-full border border-paper/20 transition-colors duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-char">
              <ArrowUp
                aria-hidden
                className="size-3.5 transition-transform duration-500 ease-[var(--ease)] group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
