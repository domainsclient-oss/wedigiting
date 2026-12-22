/**
 * The home page groups Wedigiting's services into four practices.
 * Each link points at the matching section of /services.
 */
export type ServiceLink = { label: string; note: string; href: string };

export type ServiceGroup = {
  id: string;
  number: string;
  title: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  links: ServiceLink[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "digital-marketing",
    number: "01",
    title: "Digital Marketing",
    description:
      "Be found, be followed and be chosen. Search, social and content work as one plan, measured against the enquiries and sales they bring in.",
    image: {
      src: "/images/cat-marketing.jpg",
      alt: "A glossy orange sphere at the centre of glowing orange rings and glass panels, like a signal spreading outward",
      width: 1152,
      height: 864,
    },
    links: [
      { label: "Search Engine Optimization", note: "Higher search rankings", href: "/digital-marketing-services#seo" },
      { label: "Social Media Marketing", note: "Tailored to your audience", href: "/digital-marketing-services#social-media-marketing" },
      { label: "Content Marketing", note: "A bespoke strategy", href: "/digital-marketing-services#content-marketing" },
    ],
  },
  {
    id: "brand-creative",
    number: "02",
    title: "Brand & Creative",
    description:
      "Identity, design and film that give your business a clear, recognisable voice, and make people stop and pay attention.",
    image: {
      src: "/images/cat-brand-identity.jpg",
      alt: "A brand identity kit on a dark studio table: fanned orange and grey colour swatches, logo sketches in an open notebook, business cards and a camera lens",
      width: 896,
      height: 1120,
    },
    links: [
      { label: "Branding", note: "Your business identity", href: "/digital-marketing-services#branding" },
      { label: "Video Making", note: "Edit and motion", href: "/digital-marketing-services#video-production" },
      { label: "Graphics Designing", note: "Creative that stands out", href: "/digital-marketing-services#graphic-design" },
    ],
  },
  {
    id: "digital-products",
    number: "03",
    title: "Digital Products",
    description:
      "Websites and mobile apps designed around your customers, built to load fast and simple for your team to run.",
    image: {
      src: "/images/cat-products.jpg",
      alt: "A laptop and a smartphone glowing with orange interface panels under a beam of warm light",
      width: 896,
      height: 1120,
    },
    links: [
      { label: "Mobile App Development", note: "Built for handheld devices", href: "/digital-marketing-services#mobile-app-development" },
      { label: "Website Development", note: "Content you can manage", href: "/digital-marketing-services#website-development" },
    ],
  },
  {
    id: "performance-insights",
    number: "04",
    title: "Performance & Insights",
    description:
      "Tracking, reporting and steady optimisation, so every campaign decision is backed by data and each month builds on the last.",
    image: {
      src: "/images/cat-insights.jpg",
      alt: "Glass columns filled with glowing orange liquid at rising levels, traced by a thin orange line",
      width: 1248,
      height: 832,
    },
    links: [
      { label: "Analysis & Reporting", note: "Key insights every month", href: "/digital-marketing-services#analytics-reporting" },
    ],
  },
];
