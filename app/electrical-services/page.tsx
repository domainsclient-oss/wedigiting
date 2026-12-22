import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/site";
import { ArrowDownRight, Check } from "lucide-react";
import { electricalServices } from "@/lib/electrical-services";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ContactCta } from "@/components/sections/shared/contact-cta";
import { SitePanel } from "@/components/sections/electrical/site-panel";
import { ServiceStage } from "@/components/sections/services/service-stage";
import { Atmosphere, CapsHeading, Eyebrow } from "@/components/sections/shared/editorial";
import { LinkButton } from "@/components/ui/link-button";
import { SmoothHashLink } from "@/components/ui/smooth-hash-link";
import { reveal } from "@/lib/reveal";
import { sectionHeading } from "@/lib/type-scale";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Electrical Services",
  description:
    "Electrical contracting, plumbing contracting, CCTV surveillance systems and networking & IT infrastructure, installed by one Wedigiting team.",
  alternates: { canonical: "/electrical-services" },
  openGraph: { ...baseOpenGraph, url: "/electrical-services", title: "Electrical Services | Wedigiting" },
};

export default function ElectricalServicesPage() {
  const total = electricalServices.length;

  return (
    <>
      <PageHero
        eyebrow="Electrical Services"
        title={["Wiring the spaces", "you build."]}
        accent={["build."]}
        intro="Electrical, plumbing, CCTV and network infrastructure, installed end to end for homes, villas, apartments, commercial and industrial buildings."
        media={<SitePanel />}
      />

      {/* ---------- Index ---------- */}
      <nav aria-labelledby="index-title" className="relative isolate overflow-hidden bg-char-2 py-24 text-paper lg:py-32">
        <Atmosphere glow="left" />
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>{total} services</Eyebrow>
            <CapsHeading
              id="index-title"
              lines={["Jump to", "a service."]}
              accent={["service."]}
              className={`mt-6 ${sectionHeading}`}
            />
          </div>
          <ol className="grid border-b border-paper/10 sm:grid-cols-2 sm:gap-x-10 lg:col-span-8" {...reveal(1)}>
            {electricalServices.map((s) => (
              <li key={s.slug} className="border-t border-paper/10">
                <SmoothHashLink
                  href={`#${s.slug}`}
                  className="group flex items-center gap-4 py-4 text-lead text-paper/80 transition-colors duration-300 hover:text-paper"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-paper/15 text-ember transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-char">
                    <s.icon aria-hidden className="size-3.5" strokeWidth={1.8} />
                  </span>
                  <span className="flex-1 transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-1.5">
                    {s.title}
                  </span>
                  <ArrowDownRight
                    aria-hidden
                    className="size-4 shrink-0 text-ember opacity-0 transition-[opacity,translate] duration-500 ease-[var(--ease)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:opacity-100"
                  />
                </SmoothHashLink>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* ---------- One chapter per service ---------- */}
      {electricalServices.map((service, i) => {
        const flip = i % 2 === 1;
        const Icon = service.icon;
        const surface = flip ? "bg-char-2" : "bg-char";
        return (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-title`}
            className={cn(
              "relative isolate scroll-mt-4 overflow-hidden pt-24 pb-28 text-paper lg:pt-32 lg:pb-40",
              surface,
            )}
          >
            <Atmosphere glow={flip ? "left" : "right"} />
            {/* The service's name, set huge and hollow behind the chapter */}
            <span
              aria-hidden
              className={cn(
                "hero-type pointer-events-none absolute bottom-3 -z-10 text-[clamp(3rem,7vw,6.5rem)] leading-[0.8] whitespace-nowrap text-paper/[0.025] select-none [-webkit-text-stroke:1px_rgb(239_238_234/0.14)] lg:bottom-5",
                flip ? "left-5 md:left-10 lg:left-14" : "right-5 md:right-10 lg:right-14",
              )}
            >
              {service.shortTitle}
            </span>

            <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
              <div className={cn("lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
                <ServiceStage service={{ slug: service.slug, image: service.image }} flip={flip} />
              </div>

              <div className={cn("lg:col-span-4", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")}>
                <p
                  className="flex items-center gap-3 text-[0.6875rem] font-medium tracking-[0.2em] text-paper/60 uppercase"
                  {...reveal(0)}
                >
                  <span className="grid size-8 place-items-center bg-ember text-char">
                    <Icon aria-hidden className="size-4" strokeWidth={1.8} />
                  </span>
                  {service.shortTitle}
                </p>
                <h2
                  id={`${service.slug}-title`}
                  className="hero-type mt-6 text-[clamp(2.1rem,7vw,3rem)] lg:text-[clamp(2.25rem,2.9vw,3.25rem)]"
                  {...reveal(1)}
                >
                  {service.title}
                </h2>
                <p className="mt-5 max-w-[40ch] text-lead leading-[1.4] text-paper/75" {...reveal(2)}>
                  {service.description}
                </p>
                <ul className="mt-9 grid gap-px bg-paper/10 ring-1 ring-paper/10 sm:grid-cols-2" {...reveal(3)}>
                  {service.items.map((item, n) => (
                    <li
                      key={item}
                      className={cn(
                        "group/b relative flex gap-3 p-4 text-small leading-[1.45] text-paper/80 transition-colors duration-500 hover:text-paper",
                        surface,
                        // An odd count leaves the last cell spanning the full row.
                        service.items.length % 2 === 1 && n === service.items.length - 1 && "sm:col-span-2",
                      )}
                    >
                      <span
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ember transition-transform duration-500 ease-[var(--ease)] group-hover/b:scale-x-100"
                      />
                      <Check className="mt-0.5 size-3.5 shrink-0 text-ember" strokeWidth={2.5} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-9" {...reveal(4)}>
                  <LinkButton href="/contact" variant="ember" size="lg">
                    Ask about {service.shortTitle}
                  </LinkButton>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <ContactCta />
    </>
  );
}
