"use client";

import React, { useEffect } from "react";
import Button from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-24 sm:py-32 lg:py-36 flex flex-col items-center justify-center text-center">
        <Reveal
          trigger="mount"
          y={14}
          duration={0.48}
          className="max-w-2xl mx-auto flex flex-col items-center text-center gap-6"
        >
          <div className="size-16 rounded-2xl bg-dv-bg border border-dv-border shadow-sm flex items-center justify-center">
            <BrandLogo size={28} />
          </div>

          <span className="text-sm font-medium font-sans text-dv-muted">
            Unexpected error
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans tracking-tight leading-[1.03] text-dv-text">
            Something went wrong.
          </h1>

          <p className="max-w-lg text-base sm:text-lg font-normal font-sans text-dv-lead leading-relaxed">
            An unexpected error interrupted this page. You can try loading it
            again or return to the homepage.
          </p>

          {error.digest && (
            <p className="text-xs sm:text-sm font-normal font-sans text-dv-muted">
              Reference: {error.digest}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button onClick={() => reset()} variant="primary">
              Try again
            </Button>
            <Button href="/" variant="secondary">
              Back to home
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
