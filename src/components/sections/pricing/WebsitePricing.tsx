"use client";

import React, { useEffect, useState } from "react";
import PricingCard from "@/components/sections/pricing/PricingCard";
import CurrencySwitcher, {
  type CurrencyId,
} from "@/components/sections/pricing/CurrencySwitcher";
import PlanIncludes from "@/components/sections/pricing/PlanIncludes";
import PartnerCallout from "@/components/sections/pricing/PartnerCallout";
import {
  WebDevIcon,
  LayersIcon,
  CommerceIcon,
  BracesIcon,
} from "@/components/ui/Icons";

const CURRENCY_STORAGE_KEY = "dv-currency";

function isValidCurrency(value: string | null): value is CurrencyId {
  return value === "usd" || value === "bdt";
}

interface PricingTierItem {
  name: string;
  icon: React.ReactNode;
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

const pricingTiers: PricingTierItem[] = [
  {
    name: "Starter",
    icon: <WebDevIcon size={20} />,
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
    name: "Business",
    badge: "Recommended",
    featured: true,
    icon: <LayersIcon size={20} />,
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
    name: "Store",
    icon: <CommerceIcon size={20} />,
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
  {
    name: "Custom",
    icon: <BracesIcon size={20} />,
    amountUsd: "1,249",
    amountBdt: "149,000",
    description: "For web apps, SaaS products, games and integrations.",
    timeline: "Scoped per project",
    featuresLabel: "Built around your project:",
    features: [
      "Custom web apps & SaaS platforms",
      "Game development & prototypes",
      "API & third-party integrations",
      "Cloud infrastructure & database",
      "Codebase audits & speed fixes",
    ],
    buttonText: "Book a call",
  },
];

export default function WebsitePricing() {
  const [currency, setCurrency] = useState<CurrencyId>("usd");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramCurrency = params.get("currency")?.toLowerCase() ?? null;
    if (isValidCurrency(paramCurrency)) {
      setCurrency(paramCurrency);
      return;
    }

    try {
      const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (isValidCurrency(saved)) {
        setCurrency(saved);
        return;
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timeZone === "Asia/Dhaka") {
      setCurrency("bdt");
    }
  }, []);

  const handleCurrencyChange = (nextCurrency: CurrencyId) => {
    setCurrency(nextCurrency);

    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, nextCurrency);
    } catch {
      // Ignore storage access errors.
    }

    const url = new URL(window.location.href);
    url.searchParams.set("currency", nextCurrency);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  };

  return (
    <section id="websites" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-2 pb-16 sm:pt-4 sm:pb-20 lg:pt-4 lg:pb-24">
        <div className="w-full flex justify-center mb-8 lg:mb-10">
          <CurrencySwitcher value={currency} onChange={handleCurrencyChange} />
        </div>

        <div className="w-full flex flex-col gap-4">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
            {pricingTiers.map((tier) => (
              <PricingCard
                key={tier.name}
                name={tier.name}
                badge={tier.badge}
                featured={tier.featured}
                icon={tier.icon}
                currencySymbol={currency === "bdt" ? "৳" : "$"}
                amount={currency === "bdt" ? tier.amountBdt : tier.amountUsd}
                description={tier.description}
                timeline={tier.timeline}
                featuresLabel={tier.featuresLabel}
                features={tier.features}
                buttonText={tier.buttonText}
              />
            ))}
          </div>
          <PlanIncludes />
          <PartnerCallout />
        </div>
      </div>
    </section>
  );
}
