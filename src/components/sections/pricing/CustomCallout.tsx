import React from "react";
import Link from "next/link";
import CheckItem from "@/components/ui/CheckItem";
import { ArrowRight } from "@/components/ui/Icons";
import { customBuildData } from "@/components/sections/pricing/pricingData";

interface CustomCalloutProps {
  currencySymbol: string;
  amount: string;
}

export default function CustomCallout({
  currencySymbol,
  amount,
}: CustomCalloutProps) {
  return (
    <div className="w-full bg-dv-card border border-dv-border rounded-2xl p-7 sm:p-8 lg:p-10">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center">
        {/* Left: Scope Overview, Synced Starting Rate & Primary CTA */}
        <div className="lg:col-span-5 flex flex-col items-start gap-4">
          <h3 className="text-2xl sm:text-3xl font-normal font-sans tracking-tight leading-snug text-dv-text">
            {customBuildData.title}
          </h3>
          <p className="text-sm sm:text-base font-normal font-sans leading-relaxed text-dv-muted">
            {customBuildData.description}
          </p>

          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-1">
            <span className="text-xs sm:text-sm font-medium font-sans text-dv-muted">
              From
            </span>
            <span className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-dv-text">
              {currencySymbol}
              {amount}
            </span>
          </div>

          <Link
            href={customBuildData.buttonHref}
            className="mt-2 px-6 py-3 rounded-full bg-dv-btn-primary-bg hover:bg-dv-btn-primary-hover text-dv-btn-primary-text text-sm sm:text-base font-medium font-sans transition-colors duration-200 inline-flex items-center justify-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
          >
            <span>{customBuildData.buttonText}</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </Link>
        </div>

        {/* Right: Capabilities Grid */}
        <div className="lg:col-span-7 lg:border-l lg:border-dv-border lg:pl-10 flex flex-col items-start gap-6">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            {customBuildData.features.map((feature) => (
              <CheckItem key={feature} tone="default">
                {feature}
              </CheckItem>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
