import React from "react";
import Link from "next/link";
import CheckItem from "@/components/ui/CheckItem";
import { ArrowRight } from "@/components/ui/Icons";

export interface PricingCardProps {
  name: string;
  badge?: string;
  currencySymbol?: string;
  amount?: string;
  description: string;
  timeline: string;
  featuresLabel: string;
  features: string[];
  buttonText?: string;
  buttonHref?: string;
  showButtonArrow?: boolean;
  featured?: boolean;
}

export default function PricingCard({
  name,
  badge,
  currencySymbol,
  amount,
  description,
  timeline,
  featuresLabel,
  features,
  buttonText = "Get started",
  buttonHref = "/#contact",
  showButtonArrow = false,
  featured = false,
}: PricingCardProps) {
  return (
    <article className="dv-pricing-column bg-dv-bg p-6 sm:p-7 xl:p-6 2xl:p-7">
      {/* Track 1: Tier Header, Price & Description */}
      <div className="w-full flex flex-col items-start gap-1">
        <header className="w-full flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-2xl sm:text-3xl font-medium font-sans leading-tight tracking-tight text-dv-text">
            {name}
          </h3>
          {badge && (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium font-sans bg-dv-accent-subtle text-dv-accent select-none whitespace-nowrap">
              {badge}
            </span>
          )}
        </header>

        {amount && currencySymbol && (
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-normal font-sans text-dv-muted">
              From
            </span>
            <div
              className={`flex items-baseline ${
                currencySymbol === "৳" ? "gap-0.5" : "gap-0"
              }`}
            >
              <span className="text-2xl sm:text-3xl font-normal font-sans leading-tight text-dv-lead">
                {currencySymbol}
              </span>
              <span className="text-2xl sm:text-3xl font-normal font-sans tracking-tight leading-tight text-dv-lead">
                {amount}
              </span>
            </div>
          </div>
        )}

        <p className="text-base font-normal font-sans leading-snug text-dv-muted pt-2">
          {description}
        </p>
      </div>

      {/* Track 2: Full-width Pill CTA */}
      <div className="w-full self-start">
        <Link
          href={buttonHref}
          className={`w-full h-11 rounded-full px-6 inline-flex items-center justify-center gap-2.5 text-base font-medium leading-none font-sans transition-colors duration-200 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
            featured
              ? "bg-dv-btn-primary-bg text-dv-btn-primary-text hover:bg-dv-btn-primary-hover"
              : "bg-dv-control text-dv-text hover:bg-dv-control-hover"
          }`}
        >
          <span>{buttonText}</span>
          {showButtonArrow && (
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          )}
        </Link>
      </div>

      {/* Track 3: Features Checklist */}
      <div className="w-full flex flex-col items-start gap-3.5">
        <p className="text-lg font-medium font-sans leading-snug text-dv-text">
          {featuresLabel}
        </p>
        <ul className="w-full flex flex-col items-start gap-2.5">
          {features.map((feature) => (
            <li key={feature} className="w-full">
              <CheckItem variant="bare" tone="default">
                {feature}
              </CheckItem>
            </li>
          ))}
        </ul>
      </div>

      {/* Track 4: Hairline Delivery Footer */}
      <div className="w-full pt-5 border-t border-dv-border flex items-center justify-between gap-3">
        <span className="text-sm font-normal font-sans leading-snug text-dv-muted">
          {timeline}
        </span>
      </div>
    </article>
  );
}
