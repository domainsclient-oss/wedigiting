import type { LucideIcon } from "lucide-react";
import { Compass, Lightbulb, RefreshCw, Target } from "lucide-react";

export type Pillar = { title: string; description: string; icon: LucideIcon };

export const whyChooseUs: Pillar[] = [
  {
    title: "Creative thinking",
    description:
      "We're drawn to work that challenges us. Fresh ideas, bold visuals and stories that make people stop scrolling and start paying attention.",
    icon: Lightbulb,
  },
  {
    title: "Strategic execution",
    description:
      "Ideas only matter when they're delivered well. Every campaign is planned, produced and launched with a clear purpose and a clear owner.",
    icon: Compass,
  },
  {
    title: "Business-focused solutions",
    description:
      "We start with your goals, not our toolbox. Each recommendation is tied to outcomes that matter: enquiries, sales and long-term brand value.",
    icon: Target,
  },
  {
    title: "Continuous improvement",
    description:
      "We measure, learn and refine. Regular reporting and honest reviews mean your marketing keeps getting sharper over time.",
    icon: RefreshCw,
  },
];

export type ProcessStep = { title: string; description: string; points: string[] };

export const processSteps: ProcessStep[] = [
  {
    title: "Discover",
    description:
      "We get to know your business, audience and competitors, and agree what success looks like.",
    points: ["Goals & audience", "Market research", "Audit of current channels"],
  },
  {
    title: "Strategize",
    description:
      "We turn insight into a focused plan: the right channels, messages and priorities.",
    points: ["Positioning", "Channel plan", "Roadmap & KPIs"],
  },
  {
    title: "Create",
    description:
      "Design, content, code and campaigns come together, crafted with care and reviewed with you.",
    points: ["Design & content", "Build & launch", "Quality checks"],
  },
  {
    title: "Grow",
    description:
      "We measure what's working, report clearly and keep improving results month after month.",
    points: ["Tracking & reporting", "Optimisation", "Scaling what works"],
  },
];

export const differentiators = [
  {
    title: "One team, every discipline",
    description:
      "Strategy, design, content, video and development under one roof, so your brand stays consistent everywhere.",
  },
  {
    title: "Ideas grounded in goals",
    description: "Creativity with a purpose: every concept is measured against what it should achieve.",
  },
  {
    title: "Clear, honest reporting",
    description: "You always know what we did, what changed and what we'll do next.",
  },
];

export const expertise = [
  {
    group: "Marketing",
    items: ["Search Engine Optimization", "Social Media Marketing", "Content Marketing"],
  },
  {
    group: "Creative",
    items: ["Branding", "Video Making", "Graphics Designing"],
  },
  {
    group: "Technology",
    items: ["Mobile App Development", "Website Development", "Analysis & Reporting"],
  },
];

export const approach = [
  {
    title: "Listen first",
    description:
      "Good work starts with understanding. We ask questions, challenge assumptions and make sure we're solving the right problem.",
  },
  {
    title: "Keep it collaborative",
    description:
      "You're part of the process. Regular check-ins and shared work-in-progress mean there are no surprises at launch.",
  },
  {
    title: "Craft the details",
    description:
      "From a headline to a hover state, small details shape how people feel about your brand. We sweat them.",
  },
  {
    title: "Measure and refine",
    description:
      "Launch is the beginning. We track performance and keep improving what we've built together.",
  },
];
