import { electricalServices } from "@/lib/electrical-services";
import { cn } from "@/lib/utils";

/**
 * Hero artwork for the electrical division: the four services set as a
 * distribution board, one module per service.
 */
export function ElectricalBoard() {
  return (
    <div aria-hidden className="absolute inset-0 isolate">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_100%_100%,rgb(255_90_31/0.18),transparent),radial-gradient(60%_60%_at_0%_0%,rgb(255_90_31/0.08),transparent)]" />
      <div className="grain absolute inset-0 -z-10 opacity-[0.06] mix-blend-overlay" />
      <div className="grid size-full grid-cols-2 grid-rows-2 gap-px bg-paper/10 p-px">
        {electricalServices.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={s.slug}
              className={cn(
                "relative flex flex-col justify-between p-4 sm:p-6 lg:p-8",
                i === 1 || i === 2 ? "bg-char-2" : "bg-char",
              )}
            >
              <div className="flex items-start justify-between">
                <span className="grid size-10 place-items-center bg-ember text-char sm:size-12">
                  <Icon className="size-5 sm:size-6" strokeWidth={1.8} />
                </span>
                <span className="text-small font-medium tracking-[0.12em] text-paper/35 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <p className="hero-type text-[clamp(1.25rem,4vw,2.25rem)] leading-[0.9] lg:text-[clamp(1.5rem,2.4vw,2.5rem)]">
                  {s.shortTitle}
                </p>
                <p className="mt-2 hidden text-small text-paper/55 sm:block">{s.items.length} services</p>
              </div>
              {["top-3 right-3 border-t border-r", "bottom-3 left-3 border-b border-l"].map((c) => (
                <span key={c} className={cn("absolute size-3 border-paper/25", c)} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
