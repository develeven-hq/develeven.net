"use client";

import React, { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { MOTION_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import RotatingHeroPhrase from "@/components/ui/RotatingHeroPhrase";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckIcon,
  ChevronRightIcon,
  CustomSoftwareIcon,
  GameDevIcon,
  TerminalIcon,
  WebDevIcon,
} from "@/components/ui/Icons";

type DisciplineId = "websites" | "software" | "games" | "ai";

interface DisciplineItem {
  id: DisciplineId;
  tabLabel: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  icon: React.ReactNode;
  media?: {
    src: string;
    alt: string;
    priority?: boolean;
  };
}

const DISCIPLINES: DisciplineItem[] = [
  {
    id: "websites",
    tabLabel: "Websites",
    title: "Fast, accessible websites engineered for conversion",
    description:
      "Editorial storefronts, product marketing sites, and content platforms built with clean semantics, sub-second page loads, and predictable SEO.",
    href: "/services/web-development",
    linkLabel: "Explore web development",
    icon: <WebDevIcon size={16} />,
    media: {
      src: "/images/web-dev-showcase.jpg",
      alt: "Website development showcase built by DevEleven",
      priority: true,
    },
  },
  {
    id: "software",
    tabLabel: "Custom software",
    title: "Internal platforms and SaaS products built around your workflow",
    description:
      "Replace fragile spreadsheets and manual handoffs with typed APIs, role-based portals, and dependable data pipelines your team can own.",
    href: "/services/custom-software",
    linkLabel: "Explore custom software",
    icon: <CustomSoftwareIcon size={16} />,
    media: {
      src: "/images/operations-dashboard.jpg",
      alt: "Orbit operations platform dashboard built by DevEleven",
    },
  },
  {
    id: "games",
    tabLabel: "Games",
    title: "Responsive gameplay systems and 3D or 2D builds ready for release",
    description:
      "From playable prototypes to full production runtimes, we pair expressive world-building with frame-rate stability and clean toolchains.",
    href: "/services/game-development",
    linkLabel: "Explore game development",
    icon: <GameDevIcon size={16} />,
    media: {
      src: "/images/exploration-game.png",
      alt: "Afterlight 3D exploration game preview built by DevEleven",
    },
  },
  {
    id: "ai",
    tabLabel: "AI workflows",
    title: "Senior engineers paired with structured AI build gates",
    description:
      "We accelerate boilerplate, test generation, and migrations using disciplined AI tooling while keeping every architectural choice human-reviewed.",
    href: "/pricing",
    linkLabel: "See pricing",
    icon: <TerminalIcon size={16} />,
  },
];

const HERO_PHRASES = [
  "precisely engineered.",
  "built to scale.",
  "designed to last.",
  "shipped with craft.",
] as const;

const AI_PRINCIPLES = [
  {
    title: "Human-led architecture",
    description: "Engineers own every system boundary and code review.",
  },
  {
    title: "Automated test coverage",
    description: "Every feature ships with type safety and repeatable tests.",
  },
  {
    title: "Faster release cycles",
    description: "AI tooling handles repetitive boilerplate so builds move faster.",
  },
];

export default function HeroSection() {
  const baseId = useId();
  const [activeId, setActiveId] = useState<DisciplineId>("websites");
  const tabRefs = useRef<Record<DisciplineId, HTMLButtonElement | null>>({
    websites: null,
    software: null,
    games: null,
    ai: null,
  });

  const selectTab = (id: DisciplineId, focusTab = false) => {
    setActiveId(id);
    const el = tabRefs.current[id];
    if (el) {
      el.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (focusTab) {
        el.focus();
      }
    }
  };

  const activeDiscipline =
    DISCIPLINES.find((item) => item.id === activeId) ?? DISCIPLINES[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % DISCIPLINES.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + DISCIPLINES.length) % DISCIPLINES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = DISCIPLINES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(DISCIPLINES[nextIndex].id, true);
    }
  };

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
              <span className="block">Ambitious ideas,</span>
              <RotatingHeroPhrase phrases={HERO_PHRASES} />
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
              We design and build high-performance websites, custom software, and games for teams that value clean architecture and lasting craft.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="/#contact" variant="primary">
                Start a project
              </Button>
              <Button href="/pricing" variant="secondary">
                View pricing
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Bottom Interactive Showcase Stage */}
        <Reveal
          trigger="mount"
          y={18}
          delay={0.16}
          duration={0.55}
          className="w-full flex flex-col gap-4"
        >
          {/* Accessible Tablist */}
          <div
            role="tablist"
            aria-label="Core studio disciplines"
            className="dv-tablist-scroll flex items-center gap-1.5 overflow-x-auto border-b border-dv-border pb-0"
          >
            {DISCIPLINES.map((item, index) => {
              const isSelected = activeId === item.id;
              const tabId = `${baseId}-tab-${item.id}`;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[item.id] = el;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`group relative shrink-0 inline-flex items-center gap-2 px-4 py-3 text-sm font-medium leading-none tracking-normal font-sans whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-t-lg ${
                    isSelected
                      ? "text-dv-text"
                      : "text-dv-muted hover:text-dv-text"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-flex items-center shrink-0 transition-colors duration-200 ${
                      isSelected
                        ? "text-dv-text"
                        : "text-dv-muted group-hover:text-dv-text"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span>{item.tabLabel}</span>
                  {isSelected && (
                    <motion.span
                      layoutId={`${baseId}-tab-indicator`}
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-dv-text forced-colors:bg-[Highlight]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Active Tab Panel */}
          <div className="w-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeDiscipline.id}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${activeDiscipline.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="w-full"
              >
                <div className="w-full rounded-2xl bg-dv-card border border-dv-border p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Left: Discipline Narrative & Link */}
                  <div className="lg:col-span-4 flex flex-col justify-between gap-6 h-full">
                    <div className="flex flex-col items-start gap-4">
                      <h2 className="text-xl sm:text-2xl font-medium font-sans text-dv-text tracking-tight leading-snug text-left">
                        {activeDiscipline.title}
                      </h2>

                      <p className="text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed">
                        {activeDiscipline.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-dv-border w-full">
                      <Link
                        href={activeDiscipline.href}
                        className="group inline-flex items-center gap-2 text-sm sm:text-base font-medium font-sans text-dv-text hover:text-dv-accent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md"
                      >
                        <span>{activeDiscipline.linkLabel}</span>
                        <ChevronRightIcon
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Neutral Visual Stage */}
                  <div className="lg:col-span-8 w-full">
                    {activeDiscipline.media ? (
                      <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden bg-dv-bg border border-dv-border">
                        <Image
                          src={activeDiscipline.media.src}
                          alt={activeDiscipline.media.alt}
                          fill
                          unoptimized
                          priority={activeDiscipline.media.priority}
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className="object-cover object-center"
                        />
                      </div>
                    ) : (
                      <div className="w-full aspect-16/10 rounded-xl bg-dv-featured-bg text-dv-featured-text border border-dv-featured-line p-5 sm:p-7 flex flex-col justify-center gap-3 sm:gap-3.5">
                        {AI_PRINCIPLES.map((principle) => (
                          <div
                            key={principle.title}
                            className="rounded-xl bg-dv-featured-surface border border-dv-featured-line px-4 sm:px-5 py-3 flex items-start gap-3.5"
                          >
                            <CheckIcon
                              size={16}
                              className="mt-0.5 text-dv-featured-ink shrink-0"
                            />
                            <div className="flex flex-col gap-0.5 min-w-0">
                              <span className="text-sm sm:text-base font-medium font-sans text-dv-featured-text">
                                {principle.title}
                              </span>
                              <span className="text-xs sm:text-sm font-normal font-sans text-dv-featured-ink leading-relaxed">
                                {principle.description}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
