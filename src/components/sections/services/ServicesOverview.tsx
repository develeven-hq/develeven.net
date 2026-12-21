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
  PartnershipIcon,
  ProjectIcon,
  TerminalIcon,
  WebDevIcon,
} from "@/components/ui/Icons";
import {
  ENGAGEMENT_MODELS,
  MAINTENANCE_HIGHLIGHTS,
  type EngagementModelItem,
} from "@/components/sections/services/servicesIndexData";

const ENGAGEMENT_ICONS: Record<
  EngagementModelItem["id"],
  React.ComponentType<{ size?: number | string; className?: string }>
> = {
  build: ProjectIcon,
  partnership: TerminalIcon,
  maintenance: PartnershipIcon,
};

export default function ServicesOverview() {
  return (
    <>
      {/* Hero + Asymmetric 12-Column Services Bento Grid */}
      <section className="w-full bg-dv-bg">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-24 flex flex-col gap-12 lg:gap-14">
          {/* Split Editorial Header */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <Reveal
              trigger="mount"
              y={12}
              duration={0.45}
              className="lg:col-span-7"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans leading-[1.03] tracking-tight text-dv-text text-left">
                Engineering services
                <br />
                built to ship and scale.
              </h1>
            </Reveal>

            <Reveal
              trigger="mount"
              y={14}
              delay={0.08}
              duration={0.48}
              className="lg:col-span-5 flex flex-col items-start gap-6 lg:pb-1"
            >
              <p className="text-base sm:text-lg text-dv-lead font-normal font-sans leading-relaxed max-w-lg">
                From high-speed websites and custom software to games and steady
                production upkeep, every build is led directly by engineers.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button href="#contact" variant="primary">
                  Start a project
                </Button>
                <Button href="/pricing" variant="secondary">
                  View pricing
                </Button>
              </div>
            </Reveal>
          </div>

          {/* 12-Column Asymmetric Bento Grid */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
            {/* Card 1 (7 cols): Website Development */}
            <Reveal
              as="article"
              trigger="mount"
              y={18}
              delay={0.12}
              duration={0.5}
              className="lg:col-span-7 bg-dv-card border border-dv-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden"
            >
              <div className="flex flex-col gap-4">
                <div className="w-full flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0">
                      <WebDevIcon size={20} />
                    </div>
                    <h2 className="text-dv-text text-xl sm:text-2xl font-medium font-sans tracking-tight leading-snug">
                      Website development
                    </h2>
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
                  Fast, accessible websites and digital storefronts engineered
                  for search visibility, editorial clarity, and conversion.
                </p>
              </div>

              <div className="relative w-full aspect-16/9 rounded-xl overflow-hidden bg-dv-bg border border-dv-border">
                <Image
                  src="/images/web-dev-showcase.jpg"
                  alt="Website development showcase preview"
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>

            {/* Card 2 (5 cols): Custom Software */}
            <Reveal
              as="article"
              trigger="mount"
              y={18}
              delay={0.18}
              duration={0.5}
              className="lg:col-span-5 bg-dv-card border border-dv-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden"
            >
              <div className="flex flex-col gap-4">
                <div className="w-full flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0">
                      <CustomSoftwareIcon size={20} />
                    </div>
                    <h2 className="text-dv-text text-xl sm:text-2xl font-medium font-sans tracking-tight leading-snug">
                      Custom software
                    </h2>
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
                  Purpose-built internal tools, client portals, and SaaS
                  platforms engineered around how your team actually operates.
                </p>
              </div>

              <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden bg-dv-bg border border-dv-border">
                <Image
                  src="/images/operations-dashboard.jpg"
                  alt="Custom software preview showing operations dashboard"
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
                    <h2 className="text-dv-text text-xl sm:text-2xl font-medium font-sans tracking-tight leading-snug">
                      Game development
                    </h2>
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
                  Responsive mechanics, 3D and 2D worlds, and dependable runtime
                  architecture from playable prototype to release.
                </p>
              </div>

              <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden bg-dv-bg border border-dv-border">
                <Image
                  src="/images/exploration-game.png"
                  alt="Game development preview showing 3D exploration world"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>

            {/* Card 4 (7 cols): Website Maintenance (Obsidian Featured Card) */}
            <Reveal
              as="article"
              y={18}
              delay={0.08}
              className="lg:col-span-7 bg-dv-featured-bg text-dv-featured-text rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden"
            >
              <div className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Left Copy & CTA */}
                <div className="sm:col-span-6 flex flex-col items-start gap-4">
                  <h2 className="text-2xl sm:text-3xl font-medium font-sans tracking-tight leading-tight text-dv-featured-text">
                    Website maintenance
                  </h2>

                  <p className="text-sm sm:text-base font-normal font-sans text-dv-featured-ink leading-relaxed">
                    Proactive security, uptime monitoring, speed tuning, and
                    ongoing UI updates handled directly by senior engineers.
                  </p>

                  <Link
                    href="/services/website-maintenance"
                    className="mt-1 px-5 py-2.5 rounded-full bg-dv-cta-btn-bg text-dv-cta-btn-text hover:bg-dv-cta-btn-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm sm:text-base font-medium font-sans group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-cta-text"
                  >
                    <span>Explore maintenance</span>
                    <ArrowRight
                      size={16}
                      className="text-dv-cta-btn-text transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </Link>
                </div>

                {/* Right Highlights Stack */}
                <div className="sm:col-span-6 w-full">
                  <div className="w-full bg-dv-featured-surface border border-dv-featured-line rounded-xl p-5 flex flex-col gap-3">
                    {MAINTENANCE_HIGHLIGHTS.map((point) => (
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

      {/* Sticky 5/7 Editorial Engagement Section */}
      <section className="w-full bg-dv-bg">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal y={16} className="flex flex-col items-start gap-5">
                <h2 className="text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
                  Ways to work with our studio
                </h2>

                <p className="text-dv-lead text-base sm:text-lg font-normal font-sans leading-relaxed max-w-lg">
                  Pick the engagement model that matches your scope and timeline
                  now, and adjust cleanly as your product grows.
                </p>

                <div className="pt-1">
                  <Button href="/pricing" variant="secondary">
                    Compare packages
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 w-full border-t border-dv-border">
              {ENGAGEMENT_MODELS.map((model, index) => {
                const IconComponent = ENGAGEMENT_ICONS[model.id];
                return (
                  <Reveal
                    as="article"
                    key={model.id}
                    y={14}
                    delay={index * 0.06}
                    duration={0.46}
                    className="py-6 sm:py-7 border-b border-dv-border flex items-start gap-4 sm:gap-5"
                  >
                    <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent size={20} />
                    </div>

                    <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-medium font-sans text-dv-text tracking-tight leading-snug">
                        {model.title}
                      </h3>
                      <p className="text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed max-w-2xl">
                        {model.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
