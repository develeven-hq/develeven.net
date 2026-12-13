"use client";

import React, { useEffect, useState } from "react";
import PricingCard from "@/components/sections/pricing/PricingCard";
import CurrencySwitcher, {
  type CurrencyId,
} from "@/components/sections/pricing/CurrencySwitcher";
import CustomCallout from "@/components/sections/pricing/CustomCallout";
import PricingComparison from "@/components/sections/pricing/PricingComparison";
import {
  customBuildData,
  websiteTiers,
} from "@/components/sections/pricing/pricingData";

const CURRENCY_STORAGE_KEY = "dv-currency";

function isValidCurrency(value: string | null): value is CurrencyId {
  return value === "usd" || value === "bdt";
}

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

  const currencySymbol = currency === "bdt" ? "৳" : "$";
  const customAmount =
    currency === "bdt" ? customBuildData.amountBdt : customBuildData.amountUsd;

  return (
    <>
      <section
        id="websites"
        aria-labelledby="pricing-hero-heading"
        className="w-full bg-dv-bg scroll-mt-20"
      >
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20 flex flex-col gap-10 lg:gap-12">
          {/* Split Editorial Header + Inline Currency Switcher */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <h1
                id="pricing-hero-heading"
                className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans leading-[1.03] tracking-tight text-dv-text text-left"
              >
                Fixed scope,
                <br />
                clear pricing.
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-5 lg:pb-1">
              <p className="text-base sm:text-lg font-normal font-sans leading-relaxed text-dv-lead max-w-lg">
                Pick a starting point below. We confirm the exact scope,
                deliverables, and final price in a written proposal before work
                begins.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <CurrencySwitcher
                  value={currency}
                  onChange={handleCurrencyChange}
                />
                <p className="text-xs sm:text-sm font-medium font-sans text-dv-muted">
                  One-time project fees. Taxes excluded.
                </p>
              </div>
            </div>
          </div>

          {/* 3 + 1 Pricing Architecture */}
          <div className="w-full flex flex-col gap-5">
            <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              {websiteTiers.map((tier) => (
                <PricingCard
                  key={tier.id}
                  name={tier.name}
                  badge={tier.badge}
                  featured={tier.featured}
                  currencySymbol={currencySymbol}
                  amount={currency === "bdt" ? tier.amountBdt : tier.amountUsd}
                  description={tier.description}
                  timeline={tier.timeline}
                  featuresLabel={tier.featuresLabel}
                  features={tier.features}
                  buttonText={tier.buttonText}
                />
              ))}
            </div>

            <CustomCallout
              currencySymbol={currencySymbol}
              amount={customAmount}
            />
          </div>
        </div>
      </section>

      <PricingComparison currency={currency} />
    </>
  );
}
