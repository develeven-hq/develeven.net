"use client";

import React, { useSyncExternalStore } from "react";
import PricingCard from "@/components/sections/pricing/PricingCard";
import CurrencySwitcher, {
  type CurrencyId,
} from "@/components/sections/pricing/CurrencySwitcher";
import PricingComparison from "@/components/sections/pricing/PricingComparison";
import { pricingTiers } from "@/components/sections/pricing/pricingData";
import { Reveal } from "@/components/ui/MotionPrimitives";

const CURRENCY_STORAGE_KEY = "dv-currency";
const currencyListeners = new Set<() => void>();
let cachedCurrency: CurrencyId | null = null;

function isValidCurrency(value: string | null): value is CurrencyId {
  return value === "usd" || value === "bdt";
}

function resolveClientCurrency(): CurrencyId {
  if (cachedCurrency !== null) {
    return cachedCurrency;
  }

  const params = new URLSearchParams(window.location.search);
  const paramCurrency = params.get("currency")?.toLowerCase() ?? null;
  if (isValidCurrency(paramCurrency)) {
    return paramCurrency;
  }

  try {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (isValidCurrency(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return timeZone === "Asia/Dhaka" ? "bdt" : "usd";
}

function subscribeCurrency(callback: () => void): () => void {
  currencyListeners.add(callback);

  const handleExternalChange = () => {
    cachedCurrency = null;
    callback();
  };

  window.addEventListener("popstate", handleExternalChange);
  window.addEventListener("storage", handleExternalChange);

  return () => {
    currencyListeners.delete(callback);
    window.removeEventListener("popstate", handleExternalChange);
    window.removeEventListener("storage", handleExternalChange);
  };
}

function getServerCurrencySnapshot(): CurrencyId {
  return "usd";
}

export default function WebsitePricing() {
  const currency = useSyncExternalStore(
    subscribeCurrency,
    resolveClientCurrency,
    getServerCurrencySnapshot
  );

  const handleCurrencyChange = (nextCurrency: CurrencyId) => {
    cachedCurrency = nextCurrency;

    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, nextCurrency);
    } catch {
      // Ignore storage access errors.
    }

    const url = new URL(window.location.href);
    url.searchParams.set("currency", nextCurrency);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);

    currencyListeners.forEach((listener) => listener());
  };

  const currencySymbol = currency === "bdt" ? "৳" : "$";

  return (
    <>
      <section
        id="websites"
        aria-labelledby="pricing-hero-heading"
        className="w-full bg-dv-bg scroll-mt-20"
      >
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20 flex flex-col gap-10 lg:gap-12">
          {/* Split Editorial Header */}
          <Reveal
            trigger="mount"
            y={14}
            duration={0.48}
            className="w-full flex flex-col items-center gap-4 text-center"
          >
            <h1
              id="pricing-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-normal font-sans leading-[1.03] tracking-tight text-dv-text text-center"
            >
              Choose a plan that
              <br />
              fits your goal
            </h1>
            <p className="text-base sm:text-lg font-normal font-sans leading-relaxed text-dv-lead max-w-lg text-center">
              Pick a starting point. We confirm scope and final price in a
              written proposal before work begins.
            </p>
          </Reveal>

          {/* Separated Pricing Cards with Utility Bar */}
          <Reveal
            trigger="mount"
            y={18}
            delay={0.1}
            duration={0.55}
            className="w-full flex flex-col gap-5"
          >
            {/* Top Utility Bar */}
            <div className="w-full flex flex-col items-center gap-4 text-center">
              <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
                <h2 className="text-sm font-medium font-sans leading-none tracking-wide text-dv-text">
                  Project Plans
                </h2>
                <a
                  href="#pricing-faq"
                  className="text-sm font-normal font-sans leading-snug text-dv-accent hover:text-dv-accent-hover underline underline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-sm"
                >
                  One-time fees. Taxes excluded.
                </a>
              </div>
              <CurrencySwitcher
                value={currency}
                onChange={handleCurrencyChange}
              />
            </div>

            {/* 4-Column Subgrid Tier Matrix */}
            <div className="dv-pricing-sheet-grid w-full">
              {pricingTiers.map((tier) => (
                <PricingCard
                  key={tier.id}
                  name={tier.name}
                  badge={tier.badge}
                  featured={tier.featured}
                  currencySymbol={currencySymbol}
                  amount={
                    tier.amountUsd
                      ? currency === "bdt"
                        ? tier.amountBdt
                        : tier.amountUsd
                      : undefined
                  }
                  description={tier.description}
                  timeline={tier.timeline}
                  featuresLabel={tier.featuresLabel}
                  features={tier.features}
                  buttonText={tier.buttonText}
                  buttonHref={tier.buttonHref}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <PricingComparison currency={currency} />
    </>
  );
}
