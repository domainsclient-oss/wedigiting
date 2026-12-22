import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/site";
import Link from "next/link";
import { work } from "@/lib/work";
import { PageHero } from "@/components/sections/shared/page-hero";
import { GalleryWall } from "@/components/sections/work/gallery-wall";
import { ConceptStage } from "@/components/sections/work/concept-scenes";
import { ContactCta } from "@/components/sections/shared/contact-cta";
import { Atmosphere, Index, SectionIntro } from "@/components/sections/shared/editorial";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Concept projects from Wedigiting: explorations in branding, web, social, video, mobile and analytics that show how we approach creative work.",
  alternates: { canonical: "/work" },
  openGraph: { ...baseOpenGraph, url: "/work", title: "Our Work | Wedigiting" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={["Ideas,", "made visible."]}
        accent={["visible."]}
        intro="Concept work: self-initiated explorations, not client engagements, that show how we think about brand, digital and content."
        media={<GalleryWall />}
        layout="stacked"
      >
        <p className="text-body text-paper/70">
          Client case studies are shared with permission only.{" "}
          <Link href="/contact" className="link-line font-medium text-paper decoration-ember">
            Ask us for work in your industry.
          </Link>
        </p>
      </PageHero>

      <section aria-labelledby="concepts-title" className="relative isolate overflow-hidden bg-char-2 py-28 text-paper lg:py-40">
        <Atmosphere glow="left" />
        <div className="container-site">
          <SectionIntro
            id="concepts-title"
            eyebrow="Concept work"
            lines={["Six concepts."]}
            accent={["concepts."]}
            lead="Branding, web, social, video, mobile and analytics: one exploration for each discipline we practise."
          />

          <ul className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-2 lg:mt-24 lg:gap-x-12 lg:gap-y-24">
            {work.map((item, i) => (
              <li key={item.slug} id={item.slug} className="group scroll-mt-28">
                <article>
                  <div
                    className="ring-1 ring-paper/10 transition-[box-shadow] duration-700 group-hover:ring-ember/40"
                    {...reveal(i % 2, "picture")}
                  >
                    <ConceptStage slug={item.slug} />
                  </div>

                  <div
                    className="mt-7 flex items-center justify-between gap-4 border-b border-paper/10 pb-4"
                    {...reveal(i % 2)}
                  >
                    <Index n={i + 1} of={work.length} />
                    <p className="text-right text-[0.6875rem] font-medium tracking-[0.18em] text-paper/55 uppercase">
                      {item.categories.join(" · ")}
                    </p>
                  </div>
                  <h3
                    className="hero-type mt-6 text-[clamp(1.75rem,6vw,2.25rem)] md:text-[clamp(1.6rem,3.2vw,2.125rem)] lg:text-[clamp(1.875rem,2.3vw,2.5rem)]"
                    {...reveal(i % 2 + 1)}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[46ch] text-body leading-[1.6] text-paper/65" {...reveal(i % 2 + 2)}>
                    {item.description}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
