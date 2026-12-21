import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { BrandLogo, ChevronRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found on DevEleven.",
};

const QUICK_LINKS = [
  { label: "Website development", href: "/services/web-development" },
  { label: "Custom software", href: "/services/custom-software" },
  { label: "Game development", href: "/services/game-development" },
  { label: "Pricing", href: "/pricing" },
];

export default function NotFound() {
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
            Error 404
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans tracking-tight leading-[1.03] text-dv-text">
            Page not found.
          </h1>

          <p className="max-w-lg text-base sm:text-lg font-normal font-sans text-dv-lead leading-relaxed">
            The page you are looking for may have been moved, renamed, or no
            longer exists.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button href="/" variant="primary">
              Back to home
            </Button>
            <Button href="/#contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </Reveal>

        <Reveal
          trigger="mount"
          y={16}
          delay={0.1}
          duration={0.5}
          className="mt-14 pt-8 border-t border-dv-border w-full max-w-3xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group px-4 py-3.5 rounded-xl bg-dv-card border border-dv-border hover:bg-dv-control transition-colors duration-200 flex items-center justify-between gap-2 text-sm font-medium font-sans text-dv-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
              >
                <span>{link.label}</span>
                <ChevronRightIcon
                  size={14}
                  className="text-dv-muted group-hover:text-dv-text transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
                />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
