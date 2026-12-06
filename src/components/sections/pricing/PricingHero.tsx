import React from "react";

export default function PricingHero() {
  return (
    <section className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-2 pb-4 sm:pt-4 sm:pb-5 lg:pt-10 lg:pb-6 flex flex-col items-center justify-center text-center">
        <div className="max-w-4xl flex flex-col items-center text-center">
          <h1 className="w-full text-dv-text text-4xl sm:text-5xl lg:text-6xl font-normal font-sans tracking-tight leading-[1.05] text-balance">
            Fixed scope, clear pricing
          </h1>
          <p className="mt-4 max-w-xl text-base sm:text-lg font-normal font-sans leading-relaxed text-dv-lead text-balance">
            Pick a starting point below. We confirm the exact scope and price
            in a written proposal before work begins.
          </p>
        </div>
      </div>
    </section>
  );
}
