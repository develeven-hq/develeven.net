import type { FAQItem } from "@/components/sections/FAQSection";

export interface EngagementModelItem {
  id: "build" | "partnership" | "maintenance";
  title: string;
  description: string;
}

export const MAINTENANCE_HIGHLIGHTS = [
  "24/7 uptime checks and rapid triage",
  "Staging-tested security and dependency updates",
  "Direct engineer support on month-to-month terms",
] as const;

export const ENGAGEMENT_MODELS: EngagementModelItem[] = [
  {
    id: "build",
    title: "Fixed-scope build",
    description:
      "Ideal for new websites, storefronts, and well-defined products with a clear target launch date and written deliverable list.",
  },
  {
    id: "partnership",
    title: "Product partnership",
    description:
      "Ongoing engineering alongside your team for custom software, iterative SaaS releases, and multi-phase game production.",
  },
  {
    id: "maintenance",
    title: "Maintenance retainer",
    description:
      "Steady monthly upkeep covering uptime monitoring, dependency patching, speed tuning, and priority UI fixes without long contracts.",
  },
];

export const SERVICES_INDEX_FAQS: FAQItem[] = [
  {
    question: "Can we combine multiple services in one project?",
    answer:
      "Yes. Many teams start with a website or custom software build and transition straight into a monthly maintenance plan after launch.",
  },
  {
    question: "Should we choose a fixed-scope build or an ongoing retainer?",
    answer:
      "Fixed scope works best when requirements and launch milestones are clear upfront. Ongoing retainers fit evolving products, active roadmaps, or continuous upkeep.",
  },
  {
    question: "Can you take over an existing codebase?",
    answer:
      "Yes. We start with a practical technical review of your code, dependencies, and hosting setup so we can recommend clear next steps before committing to a build.",
  },
  {
    question: "Will we own the code and assets when work finishes?",
    answer:
      "Yes. Full ownership of source code, documentation, and project assets transfers cleanly to you on completion with zero vendor lock-in.",
  },
];
