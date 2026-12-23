import type { Metadata } from "next";
import { electricalServiceHref, electricalServices } from "./electrical-services";

/**
 * The address this deployment is actually served from. Share previews (og:image,
 * og:url), the sitemap and robots.txt are built from it, so it must point at this
 * Next.js site. Hard-coding wedigiting.com broke WhatsApp previews while that domain
 * still served the old Apache site: the image URL there returns HTML.
 *
 * 1. NEXT_PUBLIC_SITE_URL, if set (an explicit override).
 * 2. On Vercel, the project's production domain: wedigiting.vercel.app today, and
 *    wedigiting.com by itself once that domain is added to the Vercel project.
 * 3. Otherwise wedigiting.com.
 * Server-only: client components must not read `site.url`.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "https://wedigiting.com";
}

export const site = {
  name: "Wedigiting",
  url: resolveSiteUrl(),
  tagline: "Digital marketing & creative agency",
  description:
    "Wedigiting is a digital marketing and creative agency in Chennai. We combine strategy, design and technology (SEO, social media, branding, video, websites and apps) to turn digital ideas into business growth.",
  location: "Chennai, India",
  phone: {
    display: "+91 98407 79113",
    href: "tel:+919840779113",
  },
  email: {
    display: "info@wedigiting.com",
    href: "mailto:info@wedigiting.com",
  },
  // Assumes the existing number (9840779113) is an Indian mobile number registered on WhatsApp.
  whatsapp: {
    number: "919840779113",
    href: "https://wa.me/919840779113",
  },
  // Linked from the current wedigiting.com footer.
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/wedigiting", icon: "facebook" },
    { label: "X (Twitter)", href: "https://twitter.com/wedigiting", icon: "x" },
  ],
} as const;

/**
 * Open Graph fields every page shares. A page's `openGraph` replaces the layout's
 * whole object (no deep merge), so pages must spread this in or they lose the
 * share image, site name and locale. The image is served by app/opengraph-image.tsx.
 */
export const baseOpenGraph: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  siteName: site.name,
  locale: "en_IN",
  images: [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Wedigiting — Digital marketing & creative agency in Chennai",
    },
  ],
};

/** `items`, when present, fly out to the right of the row on hover. */
export type NavItem = { label: string; href: string; items?: NavItem[] };

/**
 * Header items. `menu` marks "Services": it opens the dropdown and links nowhere
 * itself; its href is only a stable key.
 */
export const mainNav: (NavItem & { menu?: boolean })[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "#services-menu", menu: true },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

/**
 * Dropdown under "Services" in the header: one group per division. A `flat` group
 * has no heading of its own: its items sit directly in the dropdown list.
 */
export type NavGroup = { label: string; href: string; items: NavItem[]; flat?: boolean };

export const servicesMenu: NavGroup[] = [
  {
    label: "Digital Marketing",
    href: "/digital-marketing-services",
    items: [
      { label: "Search Engine Optimization", href: "/digital-marketing-services#seo" },
      { label: "Social Media Marketing", href: "/digital-marketing-services#social-media-marketing" },
      { label: "Content Marketing", href: "/digital-marketing-services#content-marketing" },
      { label: "Branding", href: "/digital-marketing-services#branding" },
      { label: "Video Making", href: "/digital-marketing-services#video-production" },
      { label: "Graphics Designing", href: "/digital-marketing-services#graphic-design" },
      { label: "Mobile App Development", href: "/digital-marketing-services#mobile-app-development" },
      { label: "Website Development", href: "/digital-marketing-services#website-development" },
      { label: "Analysis & Reporting", href: "/digital-marketing-services#analytics-reporting" },
    ],
  },
  {
    label: "Electrical",
    // Only a key: the division has no page of its own, each service below does.
    href: "#electrical",
    flat: true,
    // Each service links to its page and flies out that page's sections.
    items: electricalServices.map((s) => {
      const href = electricalServiceHref(s);
      return {
        label: s.title,
        href,
        items: s.segments.map((seg) => ({ label: seg.title, href: `${href}#${seg.slug}` })),
      };
    }),
  },
];

export function whatsappLink(message?: string) {
  if (!message) return site.whatsapp.href;
  return `${site.whatsapp.href}?text=${encodeURIComponent(message)}`;
}
