import type { LucideIcon } from "lucide-react";
import { Cctv, Droplets, Network, Zap } from "lucide-react";

export type ElectricalService = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  description: string;
  items: string[];
  image: { src: string; alt: string };
};

/** Wedigiting's electrical and infrastructure services, in the client's own words. */
export const electricalServices: ElectricalService[] = [
  {
    slug: "electrical-contracting",
    title: "Electrical Contracting Works",
    shortTitle: "Electrical",
    icon: Zap,
    description: "Complete electrical installation, wiring and electrical infrastructure solutions.",
    items: [
      "Individual Houses",
      "Villas & Bungalows",
      "Residential Apartments",
      "Commercial Buildings",
      "Warehouses & Industrial Building",
    ],
    image: {
      src: "/images/svc-electrical.jpg",
      alt: "Gloved hands of an electrician wiring circuit breakers in a distribution board, lit by a warm orange glow",
    },
  },
  {
    slug: "plumbing-contracting",
    title: "Plumbing Contracting Works",
    shortTitle: "Plumbing",
    icon: Droplets,
    description: "Complete water supply, drainage and plumbing installation solutions.",
    items: [
      "Residential Plumbing",
      "Villa & Bungalow Plumbing",
      "Commercial Plumbing",
      "Underground & Overhead Water Pipelines",
      "Drainage & Sanitary Systems",
    ],
    image: {
      src: "/images/svc-plumbing.jpg",
      alt: "A plumber tightening a fitting on new copper water pipes with a wrench",
    },
  },
  {
    slug: "cctv-surveillance",
    title: "CCTV Surveillance Systems",
    shortTitle: "CCTV",
    icon: Cctv,
    description: "Security camera installation and surveillance infrastructure.",
    items: [
      "IP Camera Installation",
      "HD CCTV Systems",
      "NVR & DVR Installation",
      "Camera Cabling & Networking",
      "Remote Monitoring Setup",
    ],
    image: {
      src: "/images/svc-cctv.jpg",
      alt: "Dome and bullet CCTV cameras mounted on the corner of a modern building at dusk",
    },
  },
  {
    slug: "networking-it-infrastructure",
    title: "Networking & IT Infrastructure",
    shortTitle: "Networking",
    icon: Network,
    description: "Structured cabling and network infrastructure installation.",
    items: [
      "LAN & Data Cabling",
      "Network Rack Installation",
      "Patch Panel & Switch Installation",
      "Wi-Fi Network Installation",
      "Fiber Optic Cabling",
      "Server Room Infrastructure",
    ],
    image: {
      src: "/images/svc-networking.jpg",
      alt: "A network rack with patch panels, switches and neatly bundled cables in a dark server room",
    },
  },
];
