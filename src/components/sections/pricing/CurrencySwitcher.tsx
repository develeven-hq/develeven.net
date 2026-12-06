"use client";

import React, { useRef } from "react";

export type CurrencyId = "usd" | "bdt";

const CURRENCIES: ReadonlyArray<{ id: CurrencyId; label: string }> = [
  { id: "usd", label: "USD" },
  { id: "bdt", label: "BDT" },
];

interface CurrencySwitcherProps {
  value: CurrencyId;
  onChange: (id: CurrencyId) => void;
}

export default function CurrencySwitcher({
  value,
  onChange,
}: CurrencySwitcherProps) {
  const buttonRefs = useRef<Record<CurrencyId, HTMLButtonElement | null>>({
    usd: null,
    bdt: null,
  });

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (
      event.key !== "ArrowLeft" &&
      event.key !== "ArrowRight" &&
      event.key !== "ArrowUp" &&
      event.key !== "ArrowDown"
    ) {
      return;
    }
    event.preventDefault();
    const nextIndex = (index + 1) % CURRENCIES.length;
    const nextCurrency = CURRENCIES[nextIndex].id;
    onChange(nextCurrency);
    buttonRefs.current[nextCurrency]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        role="radiogroup"
        aria-label="Currency"
        className="relative grid grid-cols-2 p-1 rounded-full bg-dv-control"
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-dv-btn-primary-bg transition-transform duration-200 ${
            value === "bdt" ? "translate-x-full" : "translate-x-0"
          }`}
        />
        {CURRENCIES.map((currency, index) => {
          const isActive = value === currency.id;
          return (
            <button
              key={currency.id}
              ref={(el) => {
                buttonRefs.current[currency.id] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(currency.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`relative z-10 px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base font-medium font-sans transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-btn-primary-bg ${
                isActive
                  ? "text-dv-btn-primary-text"
                  : "text-dv-muted hover:text-dv-text"
              }`}
            >
              {currency.label}
            </button>
          );
        })}
      </div>
      <p className="text-xs sm:text-sm font-medium font-sans tracking-wide text-dv-muted text-center">
        All plans are one-time project fees. Taxes not included.
      </p>
    </div>
  );
}
