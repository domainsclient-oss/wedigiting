import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { baseOpenGraph } from "@/lib/site";
import { electricalServiceHref, electricalServices } from "@/lib/electrical-services";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ContactCta } from "@/components/sections/shared/contact-cta";
import { HeroStage } from "./hero-stage";
import { ServiceChapter } from "./service-chapter";
import { ServiceIndex } from "./service-index";
import { LinkButton } from "@/components/ui/link-button";

function find(slug: string) {
  const service = electricalServices.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown electrical service: ${slug}`);
  return service;
}

/** Metadata for a service's own page. */
export function serviceMetadata(slug: string): Metadata {
  const service = find(slug);
  const path = electricalServiceHref(service);
  return {
    title: service.title,
    description: `${service.description} ${service.items.join(", ")}.`,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, url: path, title: `${service.title} | Wedigiting` },
  };
}

/**
 * A service's own page: the hero with the service's photo and live panel,
 * a "jump to" list, then one chapter per segment. Menu links land on the
 * chapters by their #slug.
 */
export function ServicePage({ slug }: { slug: string }) {
  const service = electricalServices.find((s) => s.slug === slug);
  if (!service) notFound();
  const { segments } = service;

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.page.title}
        accent={service.page.accent}
        intro={service.page.intro}
        media={<HeroStage slug={service.slug} image={service.image} />}
      />

      <ServiceIndex
        eyebrow={`${segments.length} services`}
        lines={["Jump to", "a service."]}
        accent={["service."]}
        entries={segments}
      />

      {segments.map((segment, i) => (
        <ServiceChapter
          key={segment.slug}
          slug={segment.slug}
          title={segment.title}
          shortTitle={segment.shortTitle}
          icon={segment.icon}
          description={segment.description}
          items={segment.scope}
          image={segment.image}
          flip={i % 2 === 1}
        >
          <LinkButton href="/contact" variant="ember" size="lg">
            Get a quote
          </LinkButton>
        </ServiceChapter>
      ))}

      <ContactCta />
    </>
  );
}
