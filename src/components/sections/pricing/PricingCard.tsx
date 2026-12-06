import React from "react";
import Link from "next/link";
import CheckItem from "@/components/ui/CheckItem";
import { ArrowRight } from "@/components/ui/Icons";

export interface PricingCardProps {
  name: string;
  badge?: string;
  icon: React.ReactNode;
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
  icon,
  currencySymbol,
  amount,
  description,
  timeline,
  featuresLabel,
  features,
  buttonText = "Get started",
  featured = false,
}: PricingCardProps) {
  const primaryTextClass = featured ? "text-dv-featured-text" : "text-dv-text";
  const secondaryTextClass = featured ? "text-dv-featured-ink" : "text-dv-muted";

  return (
    <div
      className={`relative p-6 sm:p-7 rounded-2xl flex flex-col gap-6 h-full ${
        featured
          ? "bg-dv-featured-bg text-dv-featured-text"
          : "bg-dv-card"
      }`}
    >
      {/* Header */}
      <div className="w-full flex flex-col items-start gap-4">
        <div className="w-full flex items-center justify-between gap-2">
          <div
            className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${
              featured
                ? "bg-dv-featured-surface text-dv-featured-text"
                : "bg-dv-surface text-dv-text"
            }`}
          >
            {icon}
          </div>
          {badge && (
            <span className="px-2.5 py-1 rounded-md text-xs font-medium font-sans bg-dv-featured-surface text-dv-featured-text select-none whitespace-nowrap">
              {badge}
            </span>
          )}
        </div>

        <div className="flex flex-col items-start gap-2 w-full">
          <h3
            className={`text-xl sm:text-2xl font-medium font-sans leading-snug tracking-normal ${primaryTextClass}`}
          >
            {name}
          </h3>
          <p
            className={`text-sm font-normal font-sans leading-relaxed md:min-h-12 ${secondaryTextClass}`}
          >
            {description}
          </p>
        </div>
      </div>

      {/* Price & Timeline */}
      <div className="w-full flex flex-col items-start gap-1">
        <span className={`text-xs sm:text-sm font-medium font-sans ${secondaryTextClass}`}>
          Starting from
        </span>
        <div
          className={`flex items-baseline ${
            currencySymbol === "৳" ? "gap-1" : "gap-0.5"
          }`}
        >
          <span
            className={`text-xl sm:text-2xl font-medium font-sans leading-none ${secondaryTextClass}`}
          >
            {currencySymbol}
          </span>
          <span
            className={`text-3xl sm:text-4xl font-bold font-sans tracking-tight leading-none ${primaryTextClass}`}
          >
            {amount}
          </span>
        </div>
        <span
          className={`text-xs sm:text-sm font-medium font-sans tracking-wide mt-1.5 ${secondaryTextClass}`}
        >
          {timeline}
        </span>
      </div>

      {/* CTA Button */}
      <Link
        href="/#contact"
        className={`w-full rounded-full py-3 px-6 inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-medium font-sans transition-colors duration-200 group cursor-pointer ${
          featured
            ? "bg-dv-featured-text text-dv-featured-bg hover:bg-dv-featured-btn-hover"
            : "bg-dv-surface text-dv-text hover:bg-dv-surface-hover"
        }`}
      >
        <span>{buttonText}</span>
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
        />
      </Link>

      {/* Divider */}
      <div
        className={`h-px w-full ${
          featured ? "bg-dv-featured-line" : "bg-dv-border"
        }`}
      />

      {/* Features Checklist */}
      <div className="w-full flex flex-col items-start gap-3">
        <span className={`text-sm lg:text-base font-medium font-sans ${primaryTextClass}`}>
          {featuresLabel}
        </span>
        <div className="w-full flex flex-col items-start gap-2.5">
          {features.map((feature) => (
            <CheckItem key={feature} tone={featured ? "inverse" : "default"}>
              {feature}
            </CheckItem>
          ))}
        </div>
      </div>
    </div>
  );
}
