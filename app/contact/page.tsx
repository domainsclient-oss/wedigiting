import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { baseOpenGraph, site, whatsappLink } from "@/lib/site";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ConversationScene } from "@/components/sections/contact/conversation-scene";
import { Atmosphere, CapsHeading, Eyebrow } from "@/components/sections/shared/editorial";
import { SocialIcon } from "@/components/layout/social-icon";
import { reveal } from "@/lib/reveal";
import { sectionHeading } from "@/lib/type-scale";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Wedigiting about your next project. Call +91 98407 79113, email info@wedigiting.com or send an enquiry on WhatsApp.",
  alternates: { canonical: "/contact" },
  openGraph: { ...baseOpenGraph, url: "/contact", title: "Contact Wedigiting" },
};

const lines = [
  { icon: Phone, label: "Call", value: site.phone.display, href: site.phone.href, external: false },
  { icon: Mail, label: "Email", value: site.email.display, href: site.email.href, external: false },
  {
    icon: MessageCircle,
    label: "Message",
    value: "WhatsApp us",
    href: whatsappLink("Hi Wedigiting, I'd like to discuss a project."),
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={["Let's build something", "worth growing."]}
        accent={["growing."]}
        intro="Share a little about your business and what you'd like to achieve. We'll reply with honest thoughts and clear next steps."
        media={<ConversationScene />}
      >
        <ul className="grid border-b border-paper/10">
          {lines.map(({ icon: Icon, label, value, href, external }) => (
            <li key={label} className="border-t border-paper/10 first:border-t-0">
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 py-3.5 text-lead text-paper transition-colors duration-300 hover:text-ember"
              >
                <Icon aria-hidden className="size-4 shrink-0 text-ember" />
                <span className="sr-only">{label}: </span>
                <span className="flex-1">{value}</span>
                {external && <span className="sr-only"> (opens in a new tab)</span>}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 opacity-0 transition-[opacity,translate] duration-300 ease-[var(--ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>
            </li>
          ))}
          <li className="flex items-center gap-4 border-t border-paper/10 py-3.5 text-lead text-paper/60">
            <MapPin aria-hidden className="size-4 shrink-0 text-ember" />
            {site.location}
          </li>
        </ul>
      </PageHero>

      <section aria-labelledby="form-title" className="relative isolate overflow-hidden bg-char-2 py-28 text-paper lg:py-40">
        <Atmosphere glow="left" />
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Project enquiry</Eyebrow>
              <CapsHeading
                id="form-title"
                lines={["Tell us about", "your project."]}
                accent={["project."]}
                className={`mt-6 ${sectionHeading}`}
              />
              <p className="mt-6 max-w-[38ch] text-body text-paper/70" {...reveal(2)}>
                A few lines are enough. Tell us what you sell, who you sell to and what you&apos;d like to change. Fields
                marked with an asterisk are required.
              </p>
              <div className="mt-10 border-t border-paper/10 pt-8" {...reveal(3)}>
                <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-paper/45 uppercase">Follow</p>
                <ul className="mt-4 flex gap-3" aria-label="Wedigiting on social media">
                  {site.socials.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.label} (opens in a new tab)`}
                        className="relative isolate flex size-12 items-center justify-center overflow-hidden rounded-full border border-paper/20 text-paper transition-[border-color,color] duration-500 ease-[var(--ease)] before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-ember before:transition-transform before:duration-500 before:ease-[var(--ease)] hover:border-ember hover:text-char hover:before:scale-y-100"
                      >
                        <SocialIcon name={s.icon} className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" {...reveal(2)}>
            <div className="relative border border-paper/10 bg-char/60 p-6 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8)] backdrop-blur-md sm:p-9 xl:p-12">
              <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 bg-ember" />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
