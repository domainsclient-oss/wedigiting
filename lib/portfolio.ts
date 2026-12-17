/**
 * Home page "Selected work".
 *
 * Every project here is a studio CONCEPT: self-initiated work made to show
 * how Wedigiting approaches each discipline. None is a client engagement, and
 * none carries a client name or result. Swap in real case studies (and set
 * `concept: false`) only once they are approved for publication.
 */
export type PortfolioProject = {
  id: string;
  number: string;
  category: string;
  disciplines: string;
  title: string;
  summary: string;
  concept: true;
  href: string;
  image: { src: string; alt: string; width: number; height: number };
};

export const portfolio: PortfolioProject[] = [
  {
    id: "brand-identity",
    number: "01",
    category: "Brand Identity",
    disciplines: "Branding, creative direction and visual identity.",
    title: "Ember monogram system",
    summary: "A geometric mark and a warm, paper-led palette that hold together from a business card to a gift box.",
    concept: true,
    href: "/work",
    image: {
      src: "/images/work-brand.jpg",
      alt: "Concept stationery set: envelope, business cards, notebook and gift box marked with an orange geometric monogram on dark stone",
      width: 1248,
      height: 832,
    },
  },
  {
    id: "digital-experiences",
    number: "02",
    category: "Digital Experiences",
    disciplines: "Website design, UI/UX and web development.",
    title: "Editorial web platform",
    summary: "A magazine-style site where bold imagery leads and a calm grid keeps long reads easy on every screen.",
    concept: true,
    href: "/work",
    image: {
      src: "/images/work-web.jpg",
      alt: "Concept website shown on a desktop monitor and a laptop: an orange editorial hero above a clean content grid",
      width: 1280,
      height: 720,
    },
  },
  {
    id: "campaign-creatives",
    number: "03",
    category: "Campaign Creatives",
    disciplines: "Social media campaigns, advertising and graphic design.",
    title: "Form & signal poster series",
    summary: "A run of bold, wordless shapes that work as street posters first and break down cleanly into social formats.",
    concept: true,
    href: "/work",
    image: {
      src: "/images/work-campaign.jpg",
      alt: "Concept campaign: three tall orange and cream graphic posters pasted on a dark concrete wall in raking light",
      width: 896,
      height: 1120,
    },
  },
  {
    id: "digital-products",
    number: "04",
    category: "Digital Products",
    disciplines: "Mobile applications and digital product interfaces.",
    title: "Insight mobile dashboard",
    summary: "A dark, card-based app that turns daily numbers into a few clear charts you can read at a glance.",
    concept: true,
    href: "/work",
    image: {
      src: "/images/work-app.jpg",
      alt: "Concept mobile app shown on three floating phones: orange chart cards on a dark interface",
      width: 896,
      height: 1120,
    },
  },
];
