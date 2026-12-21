import type { FAQItem } from "@/components/sections/FAQSection";

export const CONTACT_EMAIL = "contact@develeven.net";

// Dummy WhatsApp Business placeholder - replace with the real number and wa.me link
export const CONTACT_WHATSAPP_HREF = "https://wa.me/8801700000000";

export const SERVICE_OPTIONS = [
  "Website development",
  "Custom software",
  "Game development",
  "Website maintenance",
  "Something else",
] as const;

export const BUDGET_OPTIONS = [
  "Under $500",
  "$500–$1,500",
  "$1,500–$5,000",
  "$5,000+",
  "Not sure yet",
] as const;

export interface ContactNextStep {
  number: string;
  title: string;
  description: string;
}

export const NEXT_STEPS: ContactNextStep[] = [
  {
    number: "01",
    title: "We review your brief",
    description:
      "An engineer reads your message directly and replies within one business day.",
  },
  {
    number: "02",
    title: "Short scoping call",
    description:
      "We clarify goals, constraints, and technical options with zero sales pressure.",
  },
  {
    number: "03",
    title: "Written proposal",
    description:
      "You receive a clear scope, milestones, timeline, and fixed or phased estimate.",
  },
];

export const CONTACT_FAQS: FAQItem[] = [
  {
    question: "Do I need a finished brief before reaching out?",
    answer:
      "No. A rough outline of the problem you want to solve, any target dates, and your rough budget is plenty to start a productive conversation.",
  },
  {
    question: "How quickly will someone reply?",
    answer:
      "We reply within one business day, Monday through Friday. Messages go directly to our engineers rather than a sales queue.",
  },
  {
    question: "Can we sign an NDA before sharing sensitive details?",
    answer:
      "Yes. Just mention it in your brief or email subject and we can review or send a mutual NDA before discussing private plans or codebases.",
  },
  {
    question: "Can you review an existing site or codebase first?",
    answer:
      "Yes. Share a link or brief summary of the stack and current pain points. We will give you an honest assessment and practical next steps.",
  },
];
