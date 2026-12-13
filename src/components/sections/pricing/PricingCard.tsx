import React from "react";
import Link from "next/link";
import CheckItem from "@/components/ui/CheckItem";
import { ArrowRight } from "@/components/ui/Icons";

export interface PricingCardProps {
  name: string;
  badge?: string;
  currencySymbol: string;
  amount: string;
  description: string;
  timeline: string;
  featuresLabel: string;
  features: string[];
  buttonText?: string;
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
  featured = false,
}: PricingCardProps) {
  return (
    <div
      className={`relative p-7 sm:p-8 rounded-2xl flex flex-col gap-7 h-full ${
        featured
          ? "bg-dv-bg border border-dv-text"
          : "bg-dv-card border border-dv-border"
      }`}
    >
      {/* Header */}
      <div className="w-full flex flex-col items-start gap-2.5">
        <div className="w-full flex items-center justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-medium font-sans leading-snug tracking-normal text-dv-text">
            {name}
          </h3>
          {badge && (
            <span className="px-2.5 py-1 rounded-md text-xs font-medium font-sans bg-dv-surface text-dv-text select-none whitespace-nowrap">
              {badge}
            </span>
          )}
        </div>
        <p className="text-sm sm:text-base font-normal font-sans leading-relaxed text-dv-muted lg:min-h-12">
          {description}
        </p>
      </div>

      {/* Price & Timeline */}
      <div className="w-full flex flex-col items-start gap-1">
        <span className="text-xs sm:text-sm font-medium font-sans text-dv-muted">
          Starting from
        </span>
        <div
          className={`flex items-baseline ${
            currencySymbol === "৳" ? "gap-1" : "gap-0.5"
          }`}
        >
          <span className="text-xl sm:text-2xl font-medium font-sans leading-none text-dv-muted">
            {currencySymbol}
          </span>
          <span className="text-4xl sm:text-5xl font-bold font-sans tracking-tight leading-none text-dv-text">
            {amount}
          </span>
        </div>
        <span className="text-xs sm:text-sm font-medium font-sans tracking-wide text-dv-muted mt-1">
          {timeline}
        </span>
      </div>

      {/* Progressive CTA Button */}
      <Link
        href="/#contact"
        className={`w-full rounded-full py-3.5 px-6 inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-medium font-sans transition-colors duration-200 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
          featured
            ? "bg-dv-btn-primary-bg text-dv-btn-primary-text hover:bg-dv-btn-primary-hover"
            : "bg-dv-surface text-dv-text hover:bg-dv-surface-hover"
        }`}
      >
        <span>{buttonText}</span>
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
        />
      </Link>

      {/* Hairline Divider */}
      <div className="h-px w-full bg-dv-border" />

      {/* Features Checklist */}
      <div className="w-full flex flex-col items-start gap-3">
        <span className="text-base font-normal font-sans text-dv-text">
          {featuresLabel}
        </span>
        <div className="w-full flex flex-col items-start gap-3">
          {features.map((feature) => (
            <CheckItem key={feature} tone="default">
              {feature}
            </CheckItem>
          ))}
        </div>
      </div>
    </div>
  );
}
