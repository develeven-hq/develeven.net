import React from "react";
import { CheckIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import type { CurrencyId } from "@/components/sections/pricing/CurrencySwitcher";
import {
  comparisonGroups,
  websiteTiers,
  type ComparisonCellValue,
} from "@/components/sections/pricing/pricingData";

interface PricingComparisonProps {
  currency: CurrencyId;
}

function renderCellValue(value: ComparisonCellValue) {
  if (value === true) {
    return (
      <span className="inline-flex items-center text-dv-text">
        <CheckIcon size={16} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  }

  if (value === false) {
    return (
      <>
        <span className="text-dv-muted" aria-hidden="true">
          –
        </span>
        <span className="sr-only">Not included</span>
      </>
    );
  }

  return (
    <span className="text-sm font-medium font-sans text-dv-text">{value}</span>
  );
}

export default function PricingComparison({
  currency,
}: PricingComparisonProps) {
  const currencySymbol = currency === "bdt" ? "৳" : "$";
  const totalGroups = comparisonGroups.length;

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="w-full bg-dv-bg"
    >
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-4 pb-20 lg:pt-8 lg:pb-28 flex flex-col gap-10 lg:gap-12">
        <Reveal y={14} className="flex flex-col items-center gap-3 text-center">
          <h2
            id="compare-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-dv-text text-center"
          >
            Compare website plans side by side
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base font-normal font-sans leading-relaxed text-dv-muted text-center">
            Clear deliverables across every fixed-scope website tier.
          </p>
        </Reveal>

        <Reveal y={16} delay={0.08} className="w-full">
          <div
            role="region"
            aria-labelledby="compare-heading"
            tabIndex={0}
            className="dv-pricing-table-wrap w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dv-text rounded-xl"
          >
          <table className="dv-pricing-table text-left">
            <caption className="sr-only">
              Compare Starter, Business, and Store website plans
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[40%] py-4 pr-6 text-sm font-medium font-sans text-dv-muted border-b border-dv-border align-bottom"
                >
                  Feature
                </th>
                {websiteTiers.map((tier) => {
                  const amount =
                    currency === "bdt" ? tier.amountBdt : tier.amountUsd;

                  return (
                    <th
                      key={tier.id}
                      scope="col"
                      className={`w-[20%] py-4 px-4 border-b border-dv-border align-bottom ${
                        tier.featured ? "bg-dv-card rounded-t-xl" : ""
                      }`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-base sm:text-lg font-medium font-sans text-dv-text">
                          {tier.name}
                        </span>
                        <span className="text-xs sm:text-sm font-medium font-sans text-dv-muted">
                          From {currencySymbol}
                          {amount}
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {comparisonGroups.map((group, groupIndex) => {
                const isLastGroup = groupIndex === totalGroups - 1;

                return (
                  <React.Fragment key={group.title}>
                    <tr className="dv-comparison-group-row">
                      <th
                        colSpan={4}
                        scope="colgroup"
                        className={`${
                          groupIndex === 0 ? "pt-6" : "pt-8"
                        } pb-3 text-xs sm:text-sm font-medium font-sans text-dv-muted border-b border-dv-surface-border`}
                      >
                        {group.title}
                      </th>
                    </tr>
                    {group.rows.map((row, rowIndex) => {
                      const isVeryLastRow =
                        isLastGroup && rowIndex === group.rows.length - 1;

                      return (
                        <tr key={row.feature} className="dv-comparison-row">
                          <th
                            scope="row"
                            className="py-4 pr-6 text-sm sm:text-base font-normal font-sans text-dv-text border-b border-dv-border"
                          >
                            {row.feature}
                          </th>
                          {websiteTiers.map((tier) => (
                            <td
                              key={tier.id}
                              data-tier={tier.name}
                              data-featured={tier.featured ? "true" : undefined}
                              className={`py-4 px-4 text-sm font-sans border-b border-dv-border ${
                                tier.featured
                                  ? `bg-dv-card${
                                      isVeryLastRow ? " rounded-b-xl" : ""
                                    }`
                                  : ""
                              }`}
                            >
                              {renderCellValue(row.values[tier.id])}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
