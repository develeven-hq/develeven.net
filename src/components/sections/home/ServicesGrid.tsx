import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  ArrowRight,
  CheckIcon,
  ChevronRightIcon,
  CustomSoftwareIcon,
  GameDevIcon,
  WebDevIcon,
} from "@/components/ui/Icons";

const AI_POINTS = [
  "Architecture reviewed by senior engineers",
  "Automated tests on every change",
  "Clean handoff and full ownership",
];

export default function ServicesGrid() {
  return (
    <section id="services" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-12 lg:gap-14">
        {/* Editorial Section Header */}
        <Reveal
          y={16}
          className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="max-w-2xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
            Services built to ship and scale your product
          </h2>

          <Button href="/pricing" variant="secondary">
            Compare packages
          </Button>
        </Reveal>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* Card 1 (7 cols): Website Development */}
          <Reveal
            as="article"
            y={18}
            delay={0}
            className="lg:col-span-7 bg-dv-card border border-dv-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              <div className="w-full flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0">
                    <WebDevIcon size={20} />
                  </div>
                  <h3 className="text-dv-text text-xl sm:text-2xl font-medium font-sans tracking-tight leading-snug">
                    Website development
                  </h3>
                </div>

                <Link
                  href="/services/web-development"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium font-sans text-dv-lead hover:text-dv-text transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md shrink-0"
                >
                  <span>Explore</span>
                  <ChevronRightIcon
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </Link>
              </div>

              <p className="text-dv-lead text-sm sm:text-base font-normal font-sans leading-relaxed max-w-xl">
                Fast, accessible websites and digital storefronts engineered for search visibility, editorial clarity, and conversion.
              </p>
            </div>

            <div className="relative w-full aspect-16/9 rounded-xl overflow-hidden bg-dv-bg border border-dv-border">
              <Image
                src="/images/web-dev-showcase.jpg"
                alt="Website development showcase preview"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>

          {/* Card 2 (5 cols): Custom Software */}
          <Reveal
            as="article"
            y={18}
            delay={0.08}
            className="lg:col-span-5 bg-dv-card border border-dv-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              <div className="w-full flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0">
                    <CustomSoftwareIcon size={20} />
                  </div>
                  <h3 className="text-dv-text text-xl sm:text-2xl font-medium font-sans tracking-tight leading-snug">
                    Custom software
                  </h3>
                </div>

                <Link
                  href="/services/custom-software"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium font-sans text-dv-lead hover:text-dv-text transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md shrink-0"
                >
                  <span>Explore</span>
                  <ChevronRightIcon
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </Link>
              </div>

              <p className="text-dv-lead text-sm sm:text-base font-normal font-sans leading-relaxed">
                Purpose-built internal tools, client portals, and SaaS platforms engineered around how your team actually operates.
              </p>
            </div>

            <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden bg-dv-bg border border-dv-border">
              <Image
                src="/images/operations-dashboard.jpg"
                alt="Custom software preview showing Orbit operations dashboard"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>

          {/* Card 3 (5 cols): Game Development */}
          <Reveal
            as="article"
            y={18}
            delay={0}
            className="lg:col-span-5 bg-dv-card border border-dv-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              <div className="w-full flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0">
                    <GameDevIcon size={20} />
                  </div>
                  <h3 className="text-dv-text text-xl sm:text-2xl font-medium font-sans tracking-tight leading-snug">
                    Game development
                  </h3>
                </div>

                <Link
                  href="/services/game-development"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium font-sans text-dv-lead hover:text-dv-text transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md shrink-0"
                >
                  <span>Explore</span>
                  <ChevronRightIcon
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </Link>
              </div>

              <p className="text-dv-lead text-sm sm:text-base font-normal font-sans leading-relaxed">
                Responsive mechanics, 3D and 2D worlds, and dependable runtime architecture from playable prototype to release.
              </p>
            </div>

            <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden bg-dv-bg border border-dv-border">
              <Image
                src="/images/exploration-game.png"
                alt="Game development preview showing Afterlight 3D world"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>

          {/* Card 4 (7 cols): AI-Driven Engineering (Obsidian Featured Card) */}
          <Reveal
            as="article"
            y={18}
            delay={0.08}
            className="lg:col-span-7 bg-dv-featured-bg text-dv-featured-text rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden"
          >
            <div className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              {/* Left Copy & CTA */}
              <div className="sm:col-span-6 flex flex-col items-start gap-4">
                <h3 className="text-2xl sm:text-3xl font-medium font-sans tracking-tight leading-tight text-dv-featured-text">
                  AI-driven engineering
                </h3>

                <p className="text-sm sm:text-base font-normal font-sans text-dv-featured-ink leading-relaxed">
                  Experienced engineers paired with verified AI workflows to ship production software faster without cutting architectural corners.
                </p>

                <Link
                  href="/pricing"
                  className="mt-1 px-5 py-2.5 rounded-full bg-dv-cta-btn-bg text-dv-cta-btn-text hover:bg-dv-cta-btn-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm sm:text-base font-medium font-sans group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-cta-text"
                >
                  <span>View pricing</span>
                  <ArrowRight
                    size={16}
                    className="text-dv-cta-btn-text transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </Link>
              </div>

              {/* Right Quiet Engineering Guardrails */}
              <div className="sm:col-span-6 w-full">
                <div className="w-full bg-dv-featured-surface border border-dv-featured-line rounded-xl p-5 flex flex-col gap-3">
                  {AI_POINTS.map((point) => (
                    <div
                      key={point}
                      className="w-full rounded-lg bg-dv-featured-bg border border-dv-featured-line px-3.5 py-3 flex items-center gap-3"
                    >
                      <CheckIcon
                        size={15}
                        className="text-dv-featured-ink shrink-0"
                      />
                      <span className="text-xs sm:text-sm font-medium font-sans text-dv-featured-text">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
