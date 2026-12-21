import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";

export interface ServiceHeroPillar {
  title: string;
  description: string;
}

export interface ServiceObsidianShowcase {
  icon: React.ReactNode;
  title: string;
  description: string;
  pillars: ServiceHeroPillar[];
}

export interface ServiceHeroProps {
  title: React.ReactNode;
  lead: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  windowTitle: string;
  windowTag: string;
  highlights: string[];
  media?: {
    src: string;
    alt: string;
  };
  obsidianShowcase?: ServiceObsidianShowcase;
}

export default function ServiceHero({
  title,
  lead,
  primaryCtaText = "Start a project",
  primaryCtaHref = "#contact",
  secondaryCtaText,
  secondaryCtaHref,
  windowTitle,
  windowTag,
  highlights,
  media,
  obsidianShowcase,
}: ServiceHeroProps) {
  return (
    <section className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 flex flex-col gap-10 lg:gap-12">
        {/* Top Split Editorial Header */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <Reveal
            trigger="mount"
            y={12}
            duration={0.45}
            className="lg:col-span-7"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans leading-[1.03] tracking-tight text-dv-text text-left">
              {title}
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
              {lead}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button href={primaryCtaHref} variant="primary">
                {primaryCtaText}
              </Button>
              {secondaryCtaText && secondaryCtaHref && (
                <Button href={secondaryCtaHref} variant="secondary">
                  {secondaryCtaText}
                </Button>
              )}
            </div>
          </Reveal>
        </div>

        {/* Full-Width macOS Window Showcase */}
        <Reveal
          trigger="mount"
          y={18}
          delay={0.16}
          duration={0.55}
          className="w-full"
        >
          <div className="w-full rounded-2xl border border-dv-border bg-dv-bg overflow-hidden">
            {/* macOS Window Title Bar */}
            <div className="w-full bg-dv-card border-b border-dv-border px-4 sm:px-6 py-3 grid grid-cols-[auto_1fr_auto] items-center gap-4">
              <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-amber-400" />
                <span className="size-3 rounded-full bg-emerald-400" />
              </div>

              <div className="flex justify-center min-w-0">
                <div className="px-4 py-1 rounded-full bg-dv-bg border border-dv-border text-xs font-medium font-sans text-dv-muted truncate max-w-xs sm:max-w-sm">
                  {windowTitle}
                </div>
              </div>

              <span className="hidden sm:block text-xs font-medium font-sans text-dv-muted text-right shrink-0">
                {windowTag}
              </span>
            </div>

            {/* Full-Width Window Viewport */}
            {media ? (
              <div className="relative w-full aspect-16/10 sm:aspect-16/9 bg-dv-card overflow-hidden">
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 1440px) 100vw, 1312px"
                  className="object-cover object-center"
                />
              </div>
            ) : obsidianShowcase ? (
              <div className="w-full bg-dv-featured-bg text-dv-featured-text p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-8 lg:gap-10">
                <div className="flex flex-col items-start gap-4 max-w-2xl">
                  <div className="size-10 rounded-lg bg-dv-featured-surface text-dv-featured-text flex items-center justify-center shrink-0">
                    {obsidianShowcase.icon}
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal font-sans tracking-tight leading-tight text-dv-featured-text">
                    {obsidianShowcase.title}
                  </h2>
                  <p className="text-sm sm:text-base font-normal font-sans text-dv-featured-ink leading-relaxed">
                    {obsidianShowcase.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {obsidianShowcase.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-xl bg-dv-featured-surface border border-dv-featured-line p-5 sm:p-6 flex flex-col gap-2.5"
                    >
                      <CheckIcon
                        size={16}
                        className="text-dv-featured-ink shrink-0"
                      />
                      <h3 className="text-base font-medium font-sans text-dv-featured-text">
                        {pillar.title}
                      </h3>
                      <p className="text-sm font-normal font-sans text-dv-featured-ink leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Bottom 3-Column Highlights Strip */}
            <div className="w-full bg-dv-bg border-t border-dv-border grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dv-border">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="px-5 sm:px-6 py-4 flex items-center gap-2.5"
                >
                  <CheckIcon
                    size={15}
                    className="text-dv-text shrink-0"
                  />
                  <span className="text-sm font-normal font-sans text-dv-lead leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
