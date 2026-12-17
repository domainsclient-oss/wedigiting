export const site = {
  name: "Wedigiting",
  url: "https://wedigiting.com",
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

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export function whatsappLink(message?: string) {
  if (!message) return site.whatsapp.href;
  return `${site.whatsapp.href}?text=${encodeURIComponent(message)}`;
}
