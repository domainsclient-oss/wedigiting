import type { LucideIcon } from "lucide-react";
import {
  ChartColumn,
  Clapperboard,
  CodeXml,
  Fingerprint,
  Megaphone,
  Palette,
  PenLine,
  Search,
  Smartphone,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  benefits: string[];
  image: { src: string; alt: string };
};

/** Wedigiting's nine services, in the client's own words. */
export const services: Service[] = [
  {
    slug: "seo",
    title: "Search Engine Optimization",
    shortTitle: "SEO",
    icon: Search,
    summary: "SEO strategies will earn your site a higher ranking in search results.",
    description: "SEO strategies will earn your site a higher ranking in search results.",
    benefits: [
      "Technical audits that remove what holds your site back",
      "Keyword strategy mapped to real buying intent",
      "On-page optimisation and content guidance",
      "Local search visibility for location-based businesses",
    ],
    image: {
      src: "/images/svc-seo.jpg",
      alt: "Over-the-shoulder view of a laptop showing business analytics charts and sales results",
    },
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    icon: Megaphone,
    summary: "We will tailor SMM strategies conceived for your brand and your audience.",
    description: "We will tailor SMM strategies conceived for your brand and your audience.",
    benefits: [
      "Platform-specific strategy and content calendars",
      "Scroll-stopping creative and copy",
      "Paid social campaigns with clear targeting",
      "Community management that builds loyalty",
    ],
    image: {
      src: "/images/svc-social.jpg",
      alt: "Hands holding a smartphone surrounded by floating social media and marketing interface panels",
    },
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    shortTitle: "Content",
    icon: PenLine,
    summary: "We tailor a bespoke content marketing strategy for each client.",
    description: "We tailor a bespoke content marketing strategy for each client.",
    benefits: [
      "Editorial strategy built around customer questions",
      "Long-form articles, guides and landing page copy",
      "A consistent brand voice across every channel",
      "Content that supports both SEO and sales",
    ],
    image: {
      src: "/images/svc-content.jpg",
      alt: "Hands typing on a laptop at a café table beside a coffee and an open notebook",
    },
  },
  {
    slug: "branding",
    title: "Branding",
    shortTitle: "Branding",
    icon: Fingerprint,
    summary:
      "We research, design, develop and manage your business identity online to achieve your objectives and grow.",
    description:
      "We research, design, develop and manage your business identity online to achieve your objectives and grow.",
    benefits: [
      "Brand positioning and messaging",
      "Logo, colour and typography systems",
      "Brand guidelines your team can actually use",
      "Consistent rollout across digital touchpoints",
    ],
    image: {
      src: "/images/svc-branding.jpg",
      alt: "A team gathered around a table reviewing colour swatches and sketches",
    },
  },
  {
    slug: "video-production",
    title: "Video Making",
    shortTitle: "Video",
    icon: Clapperboard,
    summary: "We plan, edit and animate videos that tell your brand’s story.",
    description: "We plan, edit and animate videos that tell your brand’s story.",
    benefits: [
      "Concept development and scripting",
      "Video editing, colour grading and sound",
      "Motion graphics and animated explainers",
      "Reels and cut-downs for every platform",
    ],
    image: {
      src: "/images/art-obsidian-flow.jpg",
      alt: "Dark ribbons of light swirling into an orange glow, suggesting motion",
    },
  },
  {
    slug: "graphic-design",
    title: "Graphics Designing",
    shortTitle: "Graphics",
    icon: Palette,
    summary: "We’re drawn to projects that challenge our creativity and get us thinking outside the Cave.",
    description: "We’re drawn to projects that challenge our creativity and get us thinking outside the Cave.",
    benefits: [
      "Campaign and advertising creative",
      "Social media and digital ad design",
      "Print collateral, brochures and presentations",
      "Packaging and illustration",
    ],
    image: {
      src: "/images/svc-graphic.jpg",
      alt: "Designer sketching a logo concept on a tablet with a stylus",
    },
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    icon: Smartphone,
    summary: "We help to create mobile apps focused entirely on consumer experiences on handheld devices.",
    description: "We help to create mobile apps focused entirely on consumer experiences on handheld devices.",
    benefits: [
      "User experience and interface design",
      "iOS and Android development",
      "Prototyping and user testing",
      "Launch support and iterative updates",
    ],
    image: {
      src: "/images/svc-mobile.jpg",
      alt: "Smartphone standing upright displaying a clean app interface",
    },
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Websites",
    icon: CodeXml,
    summary: "We develop websites to enable you to manage site content effectively.",
    description: "We develop websites to enable you to manage site content effectively.",
    benefits: [
      "Custom design aligned to your brand",
      "Responsive, fast and accessible builds",
      "Easy-to-manage content",
      "SEO-ready structure and analytics setup",
    ],
    image: {
      src: "/images/svc-web.jpg",
      alt: "Dark developer workspace with a laptop showing a dashboard and a monitor showing code",
    },
  },
  {
    slug: "analytics-reporting",
    title: "Analysis & Reporting",
    shortTitle: "Analysis",
    icon: ChartColumn,
    summary: "Our digital marketing reports deliver you key insights each month across SEO, SEM, display and more.",
    description:
      "Our digital marketing reports deliver you key insights each month across SEO, SEM, display and more.",
    benefits: [
      "Analytics and conversion tracking setup",
      "Monthly reports in plain language",
      "Cross-channel performance insight",
      "Recommendations you can act on",
    ],
    image: {
      src: "/images/svc-analytics.jpg",
      alt: "Laptop screen showing website performance charts and metrics",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
