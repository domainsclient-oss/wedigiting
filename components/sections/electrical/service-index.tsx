import type { LucideIcon } from "lucide-react";
import { ArrowDownRight } from "lucide-react";
import { Atmosphere, CapsHeading, Eyebrow } from "@/components/sections/shared/editorial";
import { SmoothHashLink } from "@/components/ui/smooth-hash-link";
import { reveal } from "@/lib/reveal";
import { sectionHeading } from "@/lib/type-scale";

type ServiceIndexProps = {
  eyebrow: string;
  lines: string[];
  accent: string[];
  entries: { slug: string; title: string; icon: LucideIcon }[];
};

/** The list of chapters below a page's hero: each row glides to its chapter. */
export function ServiceIndex({ eyebrow, lines, accent, entries }: ServiceIndexProps) {
  return (
    <nav aria-labelledby="index-title" className="relative isolate overflow-hidden bg-char-2 py-24 text-paper lg:py-32">
      <Atmosphere glow="left" />
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <CapsHeading id="index-title" lines={lines} accent={accent} className={`mt-6 ${sectionHeading}`} />
        </div>
        <ol className="grid border-b border-paper/10 sm:grid-cols-2 sm:gap-x-10 lg:col-span-8" {...reveal(1)}>
          {entries.map(({ slug, title, icon: Icon }) => (
            <li key={slug} className="border-t border-paper/10">
              <SmoothHashLink
                href={`#${slug}`}
                className="group flex items-center gap-4 py-4 text-lead text-paper/80 transition-colors duration-300 hover:text-paper"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-paper/15 text-ember transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-char">
                  <Icon aria-hidden className="size-3.5" strokeWidth={1.8} />
                </span>
                <span className="flex-1 transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-1.5">
                  {title}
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
  );
}
