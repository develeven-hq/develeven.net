export type TierId = "starter" | "business" | "store";
export type PricingTierId = TierId | "custom";

export interface WebsiteTierItem {
  id: TierId;
  name: string;
  amountUsd: string;
  amountBdt: string;
  description: string;
  timeline: string;
  featuresLabel: string;
  badge?: string;
  featured?: boolean;
  features: string[];
  buttonText: string;
}

export interface PricingTierItem {
  id: PricingTierId;
  name: string;
  amountUsd?: string;
  amountBdt?: string;
  description: string;
  timeline: string;
  featuresLabel: string;
  badge?: string;
  featured?: boolean;
  features: string[];
  buttonText: string;
  buttonHref?: string;
}

export const websiteTiers: WebsiteTierItem[] = [
  {
    id: "starter",
    name: "Starter",
    amountUsd: "99",
    amountBdt: "12,000",
    description: "For personal brands and small teams launching fast.",
    timeline: "Delivered in 1–2 weeks",
    featuresLabel: "Plan includes:",
    features: [
      "Up to 5 custom pages",
      "Mobile & tablet responsive",
      "Contact form with email alerts",
      "Basic SEO & fast page speed",
      "30 days of post-launch support",
    ],
    buttonText: "Get started",
  },
  {
    id: "business",
    name: "Business",
    badge: "Popular",
    featured: true,
    amountUsd: "249",
    amountBdt: "29,000",
    description: "For growing teams managing their own site and content.",
    timeline: "Delivered in 2–4 weeks",
    featuresLabel: "Everything in Starter, plus:",
    features: [
      "Up to 12 custom pages",
      "Easy CMS to edit text & images",
      "Blog or case study section",
      "Custom components & UI polish",
      "3 months of post-launch support",
    ],
    buttonText: "Get started",
  },
  {
    id: "store",
    name: "Store",
    amountUsd: "789",
    amountBdt: "95,000",
    description: "For brands ready to sell online with full checkout.",
    timeline: "Delivered in 4–6 weeks",
    featuresLabel: "Everything in Business, plus:",
    features: [
      "Storefront for up to 50 products",
      "Cart, checkout & payment setup",
      "Order & inventory management",
      "Product search & category filters",
      "6 months of store support",
    ],
    buttonText: "Get started",
  },
];

export const customTier: PricingTierItem = {
  id: "custom",
  name: "Custom",
  description:
    "For bespoke software, games, and apps built around your product goals.",
  timeline: "Scoped to your timeline",
  featuresLabel: "What we build:",
  features: [
    "Custom software & SaaS platforms",
    "Game development & playable prototypes",
    "Web & mobile app development",
    "APIs, databases & cloud architecture",
    "Dedicated engineering & ongoing support",
  ],
  buttonText: "Talk to us",
  buttonHref: "/#contact",
};

export const pricingTiers: PricingTierItem[] = [...websiteTiers, customTier];

export type ComparisonCellValue = boolean | string;

export interface ComparisonRow {
  feature: string;
  values: Record<TierId, ComparisonCellValue>;
}

export interface ComparisonGroup {
  title: string;
  rows: ComparisonRow[];
}

export const comparisonGroups: ComparisonGroup[] = [
  {
    title: "Scope & Pages",
    rows: [
      {
        feature: "Custom pages",
        values: {
          starter: "Up to 5",
          business: "Up to 12",
          store: "Up to 12 + store",
        },
      },
      {
        feature: "Responsive design (mobile, tablet, desktop)",
        values: { starter: true, business: true, store: true },
      },
      {
        feature: "Custom UI components & polish",
        values: { starter: "Standard", business: true, store: true },
      },
    ],
  },
  {
    title: "Features & Platform",
    rows: [
      {
        feature: "Contact form with email alerts",
        values: { starter: true, business: true, store: true },
      },
      {
        feature: "Headless CMS (edit text & images)",
        values: { starter: false, business: true, store: true },
      },
      {
        feature: "Blog or case study section",
        values: { starter: false, business: true, store: true },
      },
      {
        feature: "Storefront, cart & payment checkout",
        values: {
          starter: false,
          business: false,
          store: "Up to 50 products",
        },
      },
      {
        feature: "Product search & category filters",
        values: { starter: false, business: false, store: true },
      },
    ],
  },
  {
    title: "Delivery & Support",
    rows: [
      {
        feature: "Basic SEO & performance setup",
        values: { starter: true, business: true, store: true },
      },
      {
        feature: "Estimated delivery timeline",
        values: {
          starter: "1–2 weeks",
          business: "2–4 weeks",
          store: "4–6 weeks",
        },
      },
      {
        feature: "Post-launch support",
        values: {
          starter: "30 days",
          business: "3 months",
          store: "6 months",
        },
      },
      {
        feature: "Full code & content ownership",
        values: { starter: true, business: true, store: true },
      },
    ],
  },
];
