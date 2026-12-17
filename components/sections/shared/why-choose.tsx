import Image from "next/image";
import { reveal } from "@/lib/reveal";
import { sectionHeading } from "@/lib/type-scale";
import { CapsHeading } from "./editorial";

/** An ember highlighter stroke rising under a key phrase. */
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-[linear-gradient(to_top,rgb(255_90_31/0.45)_0.34em,transparent_0.34em)] [box-decoration-break:clone]">
      {children}
    </span>
  );
}

/**
 * Why choose Wedigiting: a paper chapter between the dark About sections and
 * the ember CTA. The headline and one statement sit on the left; on the right
 * a picture is set over an offset ember block, as if dipped into the orange.
 */
export function WhyChoose() {
  return (
    <section
      aria-labelledby="why-title"
      className="field-paper relative isolate overflow-hidden py-28 lg:py-40"
    >
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.06] mix-blend-multiply" />

      <div className="container-site grid gap-16 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          <CapsHeading
            id="why-title"
            lines={["Why choose", "Wedigiting."]}
            accent={["Wedigiting."]}
            className={`${sectionHeading} [&_.text-ember]:text-ember-ink`}
          />

          <div className="mt-12 border-t border-char/15 pt-10 lg:mt-16 lg:pt-12" {...reveal(2)}>
            <p className="max-w-[30ch] text-[clamp(1.45rem,1.05rem+1.5vw,2.25rem)] leading-[1.22] font-medium tracking-[-0.02em]">
              We have specialized knowledge and experience in <Mark>Digital Marketing Services</Mark> and{" "}
              <Mark>Website Development</Mark>. We are classified as the{" "}
              <Mark>best digital marketing company in Chennai</Mark>.
            </p>
          </div>
        </div>

        {/* Picture over an offset ember block */}
        <div className="relative mx-auto w-full max-w-md sm:pr-6 sm:pb-6 lg:col-span-4 lg:col-start-9 lg:max-w-none">
          <div
            aria-hidden
            className="absolute top-6 right-0 bottom-0 left-6 hidden bg-ember sm:block"
            {...reveal(1, "picture")}
          />
          <div className="group relative aspect-[4/3] overflow-hidden sm:aspect-[4/5] bg-char" {...reveal(2, "picture")}>
            <div className="absolute inset-0">
              <Image
                src="/images/art-silk-waves.jpg"
                alt="Orange lines of light glowing across a black background"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 28rem, 90vw"
                className="object-cover transition-transform duration-[1.6s] ease-[var(--ease)] group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
