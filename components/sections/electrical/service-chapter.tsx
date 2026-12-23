import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { ServiceStage } from "@/components/sections/services/service-stage";
import { Atmosphere } from "@/components/sections/shared/editorial";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

type ServiceChapterProps = {
  /** Section id: the target of #hash links from the menu and the index. */
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  description: string;
  items: string[];
  image: { src: string; alt: string };
  /** Odd chapters mirror the layout and the surface. */
  flip: boolean;
  /** Buttons under the list. */
  children?: React.ReactNode;
};

/**
 * One full-width chapter: the picture (with its live panel, if the slug has one)
 * on one side, the name, a line of copy and a checklist on the other.
 */
export function ServiceChapter({
  slug,
  title,
  shortTitle,
  icon: Icon,
  description,
  items,
  image,
  flip,
  children,
}: ServiceChapterProps) {
  const surface = flip ? "bg-char-2" : "bg-char";
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-title`}
      className={cn("relative isolate scroll-mt-4 overflow-hidden pt-24 pb-28 text-paper lg:pt-32 lg:pb-40", surface)}
    >
      <Atmosphere glow={flip ? "left" : "right"} />
      {/* The chapter's name, set huge and hollow behind it */}
      <span
        aria-hidden
        className={cn(
          "hero-type pointer-events-none absolute bottom-3 -z-10 text-[clamp(3rem,7vw,6.5rem)] leading-[0.8] whitespace-nowrap text-paper/[0.025] select-none [-webkit-text-stroke:1px_rgb(239_238_234/0.14)] lg:bottom-5",
          flip ? "left-5 md:left-10 lg:left-14" : "right-5 md:right-10 lg:right-14",
        )}
      >
        {shortTitle}
      </span>

      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className={cn("lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
          <ServiceStage service={{ slug, image }} flip={flip} />
        </div>

        <div className={cn("lg:col-span-4", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")}>
          <p
            className="flex items-center gap-3 text-[0.6875rem] font-medium tracking-[0.2em] text-paper/60 uppercase"
            {...reveal(0)}
          >
            <span className="grid size-8 place-items-center bg-ember text-char">
              <Icon aria-hidden className="size-4" strokeWidth={1.8} />
            </span>
            {shortTitle}
          </p>
          <h2
            id={`${slug}-title`}
            className="hero-type mt-6 text-[clamp(2.1rem,7vw,3rem)] lg:text-[clamp(2.25rem,2.9vw,3.25rem)]"
            {...reveal(1)}
          >
            {title}
          </h2>
          <p className="mt-5 max-w-[40ch] text-lead leading-[1.4] text-paper/75" {...reveal(2)}>
            {description}
          </p>
          <ul className="mt-9 grid gap-px bg-paper/10 ring-1 ring-paper/10 sm:grid-cols-2" {...reveal(3)}>
            {items.map((item, n) => (
              <li
                key={item}
                className={cn(
                  "group/b relative flex gap-3 p-4 text-small leading-[1.45] text-paper/80 transition-colors duration-500 hover:text-paper",
                  surface,
                  // An odd count leaves the last cell spanning the full row.
                  items.length % 2 === 1 && n === items.length - 1 && "sm:col-span-2",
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

          {children && (
            <div className="mt-9 flex flex-wrap gap-3" {...reveal(4)}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
