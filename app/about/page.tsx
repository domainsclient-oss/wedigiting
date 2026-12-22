import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/site";
import Image from "next/image";
import { approach, expertise } from "@/lib/content";
import { PageHero } from "@/components/sections/shared/page-hero";
import { AboutBannerFoot } from "@/components/sections/about/about-banner-foot";
import { ServiceOrbit } from "@/components/sections/about/service-orbit";
import { WhyChoose } from "@/components/sections/shared/why-choose";
import { ContactCta } from "@/components/sections/shared/contact-cta";
import { Atmosphere, Index, SectionIntro } from "@/components/sections/shared/editorial";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Wedigiting, a Chennai digital marketing and creative agency combining strategy, design and technology to help businesses grow.",
  alternates: { canonical: "/about" },
  openGraph: { ...baseOpenGraph, url: "/about", title: "About Wedigiting" },
};

/** One picture per discipline, in the same order as `expertise`. */
const expertiseImages = [
  { src: "/images/svc-analytics.jpg", alt: "A laptop showing website traffic and bounce-rate charts" },
  { src: "/images/svc-graphic.jpg", alt: "A designer sketching a logo on a tablet with a stylus" },
  { src: "/images/svc-web.jpg", alt: "A dark developer workspace with a dashboard on a laptop and code on a monitor" },
];

/** An ember highlighter stroke under key phrases. */
function Hl({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-[linear-gradient(to_top,rgb(255_90_31/0.35)_0.32em,transparent_0.32em)] [box-decoration-break:clone] text-paper">
      {children}
    </span>
  );
}

const chapter = "relative isolate overflow-hidden py-28 text-paper lg:py-40";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Wedigiting"
        title={["Branding.", "Advertising. Ideas."]}
        accent={["Ideas."]}
        intro="We're a digital marketing and creative agency helping ambitious businesses show up online with clarity, confidence and purpose."
        media={<ServiceOrbit />}
        footer={<AboutBannerFoot />}
      />

      {/* ---------- Story ---------- */}
      <section aria-labelledby="story-title" className={`${chapter} bg-char-2`}>
        <Atmosphere glow="left" />
        <div className="container-site">
          <SectionIntro id="story-title" eyebrow="Our story" lines={["Creativity and strategy,", "at the same table."]} accent={["table."]} />

          <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
            <p
              className="text-[clamp(1.5rem,1.1rem+1.6vw,2.4rem)] leading-[1.18] font-medium tracking-[-0.02em] text-paper/85 lg:col-span-7"
              {...reveal(0)}
            >
              Wedigiting is a best <Hl>digital marketing company</Hl> that focuses on Social Media Marketing, Search
              Engine Optimisation, Online Branding, Website Development, E‑commerce solutions, App Development.
            </p>
            <div className="grid content-start gap-6 border-t border-paper/10 pt-8 text-body text-paper/70 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:border-l lg:pt-2 lg:pl-10" {...reveal(1)}>
              <p>
                Our team develops effective content strategies for forward thinking companies. We have a proven track
                record in <Hl>increasing search engine rankings</Hl>.
              </p>
              <p>
                Our team of specialists consistently delivers <Hl>outstanding results</Hl> combining creative ideas with
                our vast experience. We can help you build a <Hl>sustainable, meaningful relationship</Hl> with your
                clients by engaging them with your brand using social media.
              </p>
              <p>
                We work in areas as diverse as search engine optimization, social media marketing, content marketing and
                digital marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Mission and vision ---------- */}
      <section aria-labelledby="purpose-title" className={`${chapter} bg-char`}>
        <Atmosphere glow="right" />
        <div className="container-site">
          <SectionIntro id="purpose-title" eyebrow="Purpose" lines={["Why we exist."]} accent={["exist."]} />
          <div className="mt-16 grid border-y border-paper/10 md:grid-cols-2 lg:mt-24">
            {[
              {
                label: "Our mission",
                text: "To deliver high-quality, cost-effective digital marketing that adds value for customers through constant improvement of our process.",
              },
              {
                label: "Our vision",
                text: "To be the partner growing businesses trust to turn digital ideas into lasting brand value and measurable growth.",
              },
            ].map((item, i) => (
              <div
                key={item.label}
                className="group py-12 md:py-16 md:first:pr-12 md:last:border-l md:last:border-paper/10 md:last:pl-12 max-md:last:border-t max-md:last:border-paper/10"
                {...reveal(i + 1)}
              >
                <div className="flex items-center gap-4">
                  <Index n={i + 1} />
                  <span aria-hidden className="h-px w-8 bg-paper/20 transition-[width,background-color] duration-500 ease-[var(--ease)] group-hover:w-14 group-hover:bg-ember" />
                  <h3 className="text-[0.75rem] font-medium tracking-[0.2em] text-paper/60 uppercase">{item.label}</h3>
                </div>
                <p className="mt-8 max-w-[26ch] text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-[1.18] font-medium tracking-[-0.02em]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Expertise ---------- */}
      <section aria-labelledby="expertise-title" className={`${chapter} bg-char-2`}>
        <Atmosphere glow="left" />
        <div className="container-site">
          <SectionIntro
            id="expertise-title"
            eyebrow="Expertise"
            lines={["Strategy, creative", "and code."]}
            accent={["code."]}
            lead="Specialised knowledge across marketing, creative and technology, working as one team so nothing gets lost between disciplines."
          />
          <div className="mt-16 grid gap-16 md:grid-cols-3 md:gap-8 lg:mt-24 lg:gap-10">
            {expertise.map((group, i) => (
              <article key={group.group} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-char" {...reveal(i, "picture")}>
                  <div className="absolute inset-0">
                    <Image
                      src={expertiseImages[i].src}
                      alt={expertiseImages[i].alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover grayscale-[35%] transition-[transform,filter] duration-[1.4s] ease-[var(--ease)] group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/60 to-transparent" />
                  </div>
                </div>
                <div className="mt-8 flex items-baseline justify-between gap-4" {...reveal(i)}>
                  <h3 className="hero-type text-[clamp(2rem,3.4vw,3rem)] transition-colors duration-500 group-hover:text-ember">
                    {group.group}
                  </h3>
                  <Index n={i + 1} of={expertise.length} />
                </div>
                <ul className="mt-6 border-b border-paper/10" {...reveal(i + 1)}>
                  {group.items.map((item) => (
                    <li key={item} className="border-t border-paper/10 py-3 text-body text-paper/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Working approach ---------- */}
      <section aria-labelledby="approach-title" className={`${chapter} bg-char`}>
        <Atmosphere glow="right" />
        <div className="container-site">
          <SectionIntro
            id="approach-title"
            eyebrow="Our approach"
            lines={["How we work", "with you."]}
            accent={["you."]}
            lead="Four habits behind every project, whatever its size."
          />
          {/* Four steps on one hairline; a node marks each, and an ember wash rises on hover */}
          <ol className="mt-14 grid border-b border-paper/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {approach.map((a, i) => (
              <li
                key={a.title}
                className={cn(
                  "group relative isolate flex flex-col border-t border-paper/10 py-10 sm:px-7 lg:px-8 lg:py-12",
                  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-gradient-to-t before:from-ember/[0.09] before:to-transparent before:transition-transform before:duration-700 before:ease-[var(--ease)] hover:before:scale-y-100",
                  i % 2 === 1 && "sm:border-l",
                  i > 0 && "lg:border-l",
                  i % 2 === 0 && "sm:pl-0 lg:pl-8",
                  i === 0 && "lg:pl-0",
                )}
                {...reveal(i)}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute -top-[5px] size-[9px] rounded-full border border-paper/30 bg-char transition-[background-color,border-color,scale] duration-500 ease-[var(--ease)] group-hover:scale-125 group-hover:border-ember group-hover:bg-ember",
                    i === 0 ? "left-0" : i % 2 === 0 ? "left-0 lg:left-8" : "left-0 sm:left-7 lg:left-8",
                  )}
                />
                <div className="flex items-center gap-3">
                  <Index n={i + 1} />
                  <span
                    aria-hidden
                    className="h-px w-6 bg-paper/20 transition-[width,background-color] duration-500 ease-[var(--ease)] group-hover:w-10 group-hover:bg-ember"
                  />
                </div>
                <h3 className="hero-type mt-8 text-[clamp(1.5rem,1.2rem+0.9vw,1.875rem)] transition-colors duration-500 group-hover:text-ember lg:mt-12 lg:min-h-[1.84em]">
                  {a.title}
                </h3>
                <p className="mt-4 max-w-[34ch] text-body leading-[1.6] text-paper/65 transition-colors duration-500 group-hover:text-paper/85">
                  {a.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyChoose />
      <ContactCta />
    </>
  );
}
