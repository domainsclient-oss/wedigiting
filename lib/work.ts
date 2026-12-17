/**
 * Concept projects.
 *
 * These are self-initiated explorations created to illustrate Wedigiting's
 * approach. They are NOT client engagements and carry no client names or
 * results. Replace or extend with real case studies once they are approved
 * for publication.
 */
export type WorkItem = {
  slug: string;
  title: string;
  categories: string[];
  description: string;
  image: { src: string; alt: string };
};

export const work: WorkItem[] = [
  {
    slug: "identity-system-concept",
    title: "A warm, modular identity system",
    categories: ["Branding", "Graphics Designing"],
    description:
      "An exploration of how layered forms and a restrained palette can become a flexible brand system, scaling from a favicon to a full campaign without losing character.",
    image: {
      src: "/images/art-orange-layers.jpg",
      alt: "Glowing orange crystalline streaks layered across a black background",
    },
  },
  {
    slug: "commerce-dashboard-concept",
    title: "Commerce experience & dashboard",
    categories: ["Website Development", "E-commerce"],
    description:
      "A concept for a storefront paired with an owner dashboard: product, orders and performance in one calm, dark interface built for daily use.",
    image: {
      src: "/images/svc-web.jpg",
      alt: "Dark workspace with a laptop showing a dashboard and a monitor showing code",
    },
  },
  {
    slug: "social-launch-concept",
    title: "Social-first launch campaign",
    categories: ["Social Media", "Content"],
    description:
      "A content framework for launching a product on social: a sequenced calendar, reusable templates and short-form formats designed for the feed.",
    image: {
      src: "/images/svc-social.jpg",
      alt: "Hands holding a smartphone surrounded by floating social media interface panels",
    },
  },
  {
    slug: "motion-identity-concept",
    title: "Motion identity in light and flow",
    categories: ["Video Making"],
    description:
      "An animated brand sequence: logo motion, kinetic type and rhythm-led editing, cut down for reels, stories and launch videos.",
    image: {
      src: "/images/art-orange-layers.jpg",
      alt: "Ribbons of orange light folding through a dark field, scattered with glowing particles",
    },
  },
  {
    slug: "mobile-app-concept",
    title: "Editorial mobile app interface",
    categories: ["Mobile App", "UI Design"],
    description:
      "A quiet, typography-led app concept that puts content first: generous spacing, one clear action per screen and fluid transitions.",
    image: {
      src: "/images/svc-mobile.jpg",
      alt: "Smartphone standing upright displaying a minimal app interface",
    },
  },
  {
    slug: "growth-reporting-concept",
    title: "Growth reporting, made readable",
    categories: ["Analytics", "SEO"],
    description:
      "A reporting format that turns raw channel data into a one-page story: what moved, why it moved and what happens next.",
    image: {
      src: "/images/svc-seo.jpg",
      alt: "Laptop screen showing business analytics charts and sales results",
    },
  },
];
