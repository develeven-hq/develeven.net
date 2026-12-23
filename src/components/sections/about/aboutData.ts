import type { FAQItem } from "@/components/sections/FAQSection";

export interface StudioFact {
  label: string;
  value: string;
}

export interface StudioPrinciple {
  id: "engineer-led" | "small-teams" | "inspectable" | "long-term";
  title: string;
  description: string;
}

export interface CoreFocusItem {
  label: string;
  statement: string;
  href: string;
}

export const STUDIO_FACTS: StudioFact[] = [
  {
    label: "Location",
    value: "Dhaka (UTC+6), working worldwide",
  },
  {
    label: "Structure",
    value: "Engineer-led, zero account layers",
  },
  {
    label: "Ownership",
    value: "Full code, assets, and docs handover",
  },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    id: "engineer-led",
    title: "Practitioners lead every build",
    description:
      "The people who scope your architecture and attend check-ins are the same engineers writing and reviewing production code.",
  },
  {
    id: "small-teams",
    title: "Small, focused collaboration",
    description:
      "No agency relay race or account-manager translation. We work inside shared repositories with direct channels and clear weekly progress.",
  },
  {
    id: "inspectable",
    title: "Readable, inspectable systems",
    description:
      "Clean TypeScript, meaningful automated tests, and honest technical reviews keep codebases calm to maintain long after launch.",
  },
  {
    id: "long-term",
    title: "Built to be owned",
    description:
      "Whether we hand off to your internal team or stay on for maintenance, you leave with practical docs and zero vendor lock-in.",
  },
];

export const CORE_FOCUS: CoreFocusItem[] = [
  {
    label: "Website development",
    statement:
      "Fast, accessible websites and storefronts built for clarity, search visibility, and conversion.",
    href: "/services/web-development",
  },
  {
    label: "Custom software",
    statement:
      "Internal platforms, client portals, and SaaS tools tailored around how your team actually works.",
    href: "/services/custom-software",
  },
  {
    label: "Game development",
    statement:
      "Responsive gameplay systems, 2D and 3D worlds, and steady runtimes from prototype to release.",
    href: "/services/game-development",
  },
];

export const ABOUT_FAQS: FAQItem[] = [
  {
    question: "Who will we actually work with day to day?",
    answer:
      "You work directly with the engineers building your product. There are no layers of account managers between your feedback and the code.",
  },
  {
    question: "How do you handle timezone differences with global clients?",
    answer:
      "We are based in Dhaka (UTC+6) and run async-first updates with overlapping call windows across Europe, the Middle East, Asia, and North America.",
  },
  {
    question: "Which tools do you use to collaborate during a build?",
    answer:
      "We adapt to your team's workflow, typically sharing GitHub pull requests, preview deployments, and direct Discord, Slack, or email updates.",
  },
  {
    question: "Do you take on short advisory or audit engagements?",
    answer:
      "Yes. If you want an honest review of an existing website, codebase, or game build before committing to a larger roadmap, we can start there.",
  },
];
