import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, SpinnerIcon } from "@/components/ui/Icons";
import GrainOverlay from "@/components/ui/GrainOverlay";

function WebDevDiagram() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className="size-44 sm:size-48 text-dv-text"
    >
      {/* Top dimension guide, column grid lines & media placeholder cross */}
      <g
        stroke="var(--color-dv-muted)"
        strokeWidth="1"
        strokeDasharray="2 3.5"
      >
        <line x1="24" y1="30" x2="176" y2="30" />
        <line x1="24" y1="26" x2="24" y2="34" />
        <line x1="100" y1="26" x2="100" y2="34" />
        <line x1="176" y1="26" x2="176" y2="34" />
        <line x1="74" y1="62" x2="74" y2="158" />
        <line x1="126" y1="62" x2="126" y2="158" />
        <line x1="110" y1="76" x2="164" y2="144" />
        <line x1="164" y1="76" x2="110" y2="144" />
      </g>

      {/* Browser viewport and editorial wireframe layout */}
      <g stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round">
        <rect x="24" y="42" width="152" height="116" rx="8" />
        <line x1="24" y1="62" x2="176" y2="62" />
        <circle cx="36" cy="52" r="2" />
        <circle cx="45" cy="52" r="2" />
        <circle cx="54" cy="52" r="2" />
        <rect x="74" y="48" width="66" height="8" rx="4" />

        <rect x="36" y="76" width="62" height="22" rx="3" />
        <line x1="36" y1="112" x2="96" y2="112" strokeLinecap="round" />
        <line x1="36" y1="122" x2="88" y2="122" strokeLinecap="round" />
        <line x1="36" y1="132" x2="74" y2="132" strokeLinecap="round" />
        <rect x="36" y="140" width="32" height="8" rx="4" />

        <rect x="110" y="76" width="54" height="68" rx="4" />
      </g>
    </svg>
  );
}

function CustomSoftwareDiagram() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className="size-44 sm:size-48 text-dv-text"
    >
      {/* Dotted system bus axes and outer topology ring */}
      <g
        stroke="var(--color-dv-muted)"
        strokeWidth="1"
        strokeDasharray="2 3.5"
      >
        <circle cx="100" cy="100" r="64" />
        <line x1="100" y1="16" x2="100" y2="184" />
        <line x1="16" y1="100" x2="184" y2="100" />
      </g>

      {/* Solid bus links and nodes */}
      <g stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round">
        <line x1="100" y1="48" x2="100" y2="72" />
        <line x1="100" y1="128" x2="100" y2="146" />
        <line x1="50" y1="100" x2="72" y2="100" />
        <line x1="128" y1="100" x2="150" y2="100" />

        {/* Central core module */}
        <rect
          x="72"
          y="72"
          width="56"
          height="56"
          rx="8"
          fill="var(--color-dv-card)"
        />
        <path
          d="M90 94 L83 100 L90 106"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M110 94 L117 100 L110 106"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="103" y1="91" x2="97" y2="109" strokeLinecap="round" />

        {/* Top API module */}
        <rect
          x="80"
          y="26"
          width="40"
          height="22"
          rx="4"
          fill="var(--color-dv-card)"
        />
        <line x1="88" y1="34" x2="112" y2="34" strokeLinecap="round" />
        <line x1="88" y1="40" x2="104" y2="40" strokeLinecap="round" />

        {/* Bottom database cylinder */}
        <path
          d="M80 152 L80 168 A20 6 0 0 0 120 168 L120 152 Z"
          fill="var(--color-dv-card)"
        />
        <ellipse
          cx="100"
          cy="152"
          rx="20"
          ry="6"
          fill="var(--color-dv-card)"
        />
        <path d="M80 160 A20 6 0 0 0 120 160" />

        {/* Left client node */}
        <rect
          x="22"
          y="88"
          width="28"
          height="24"
          rx="4"
          fill="var(--color-dv-card)"
        />
        <line x1="28" y1="96" x2="44" y2="96" strokeLinecap="round" />
        <line x1="28" y1="103" x2="39" y2="103" strokeLinecap="round" />

        {/* Right worker / service node */}
        <rect
          x="150"
          y="88"
          width="28"
          height="24"
          rx="4"
          fill="var(--color-dv-card)"
        />
        <circle cx="164" cy="100" r="5" />
      </g>

      {/* Core port junction dots */}
      <g fill="currentColor">
        <circle cx="100" cy="72" r="2" />
        <circle cx="100" cy="128" r="2" />
        <circle cx="72" cy="100" r="2" />
        <circle cx="128" cy="100" r="2" />
      </g>
    </svg>
  );
}

function GameDevDiagram() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className="size-44 sm:size-48 text-dv-text"
    >
      {/* Blueprint axes extending outside shell */}
      <g
        stroke="var(--color-dv-muted)"
        strokeWidth="1"
        strokeDasharray="2 3.5"
      >
        <line x1="100" y1="28" x2="100" y2="172" />
        <line x1="16" y1="92" x2="184" y2="92" />
      </g>

      {/* Shoulder bumpers & controller shell */}
      <g stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round">
        <path d="M40 66 C45 55 57 52 72 52" strokeLinecap="round" />
        <path d="M160 66 C155 55 143 52 128 52" strokeLinecap="round" />
        <path
          d="M62 62 L138 62 C158 62 172 76 174 96 L177 128 C178 142 168 150 156 148 C146 146 140 138 134 128 C130 123 124 122 116 122 L84 122 C76 122 70 123 66 128 C60 138 54 146 44 148 C32 150 22 142 23 128 L26 96 C28 76 42 62 62 62 Z"
          fill="var(--color-dv-card)"
        />
      </g>

      {/* Dotted construction circles inside shell */}
      <g
        stroke="var(--color-dv-muted)"
        strokeWidth="1"
        strokeDasharray="2 3.5"
      >
        <circle cx="58" cy="92" r="20" />
        <circle cx="142" cy="92" r="20" />
        <line x1="100" y1="62" x2="100" y2="122" />
      </g>

      {/* D-pad, face buttons, twin analog sticks & center controls */}
      <g stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round">
        {/* Left D-pad cross */}
        <path d="M54 79 H62 V88 H71 V96 H62 V105 H54 V96 H45 V88 H54 Z" />

        {/* Right 4-button diamond */}
        <circle cx="142" cy="81" r="4" />
        <circle cx="153" cy="92" r="4" />
        <circle cx="142" cy="103" r="4" />
        <circle cx="131" cy="92" r="4" />

        {/* Twin concentric analog sticks */}
        <circle cx="82" cy="108" r="9" />
        <circle cx="82" cy="108" r="4.5" />
        <circle cx="118" cy="108" r="9" />
        <circle cx="118" cy="108" r="4.5" />

        {/* Center system controls */}
        <rect x="86" y="75" width="8" height="3.5" rx="1.75" />
        <rect x="106" y="75" width="8" height="3.5" rx="1.75" />
        <circle cx="100" cy="88" r="3" />
      </g>
    </svg>
  );
}

const BOTTOM_SERVICES = [
  {
    diagram: <WebDevDiagram />,
    label: "Website development",
    description:
      "Fast, accessible websites and web apps built for performance, search, and scale.",
  },
  {
    diagram: <CustomSoftwareDiagram />,
    label: "Custom software",
    description:
      "Purpose-built tools, client platforms, and SaaS products tailored to how you operate.",
  },
  {
    diagram: <GameDevDiagram />,
    label: "Game development",
    description:
      "Compelling worlds, responsive mechanics, and solid technical foundations from prototype to release.",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col items-center gap-16 lg:gap-20 overflow-hidden">
        {/* Centered Heading */}
        <h2 className="max-w-3xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-center">
          Services we provide to build and scale your product
        </h2>

        {/* Two Rows Layout */}
        <div className="w-full flex flex-col gap-4">
          {/* Row 1: Three Portrait Wireframe Service Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {BOTTOM_SERVICES.map((service) => (
              <article
                key={service.label}
                className="w-full min-h-96 sm:min-h-104 lg:min-h-112 p-6 sm:p-7 lg:p-8 bg-dv-card rounded-2xl flex flex-col justify-between gap-6"
              >
                {/* Top: Domain Wireframe Illustration */}
                <div className="w-full flex-1 flex items-center justify-center py-6 sm:py-8">
                  {service.diagram}
                </div>

                {/* Bottom: Label & Description */}
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-dv-text text-lg sm:text-xl font-medium font-sans tracking-tight leading-snug">
                    {service.label}
                  </h3>
                  <p className="text-dv-muted text-sm sm:text-base font-normal font-sans leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Row 2: Full-Width Horizontal AI-Driven Development Banner */}
          <article className="relative w-full rounded-2xl overflow-hidden bg-dv-featured-bg">
            <Image
              src="/images/abstract-blue.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />

            {/* Directional scrim keeps left copy crisp while letting artwork breathe on the right */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-r from-dv-featured-bg via-dv-featured-bg/92 via-55% to-dv-featured-bg/45"
            />

            <GrainOverlay className="opacity-20" />

            <div className="relative z-10 w-full p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Title, Pitch & Real CTA */}
              <div className="lg:col-span-6 flex flex-col items-start gap-4 sm:gap-5">
                <h3 className="text-dv-featured-text text-2xl sm:text-3xl font-medium font-sans tracking-tight leading-tight">
                  AI-driven development
                </h3>
                <p className="max-w-lg text-dv-featured-ink text-sm sm:text-base font-normal font-sans leading-relaxed">
                  Pairing experienced engineers with AI tools to build and ship software in half the time.
                </p>
                <Link
                  href="/pricing"
                  className="mt-1 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-dv-cta-btn-bg text-dv-cta-btn-text hover:bg-dv-cta-btn-hover transition-colors duration-200 group inline-flex items-center justify-center gap-2 font-sans text-sm sm:text-base font-medium cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-cta-text"
                >
                  <span>View pricing</span>
                  <ArrowRight
                    size={16}
                    className="text-dv-cta-btn-text transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </Link>
              </div>

              {/* Right: Contained Product Window */}
              <div className="lg:col-span-6 w-full">
                <div className="flex w-full flex-col gap-3 rounded-2xl bg-dv-bg p-4 sm:p-5">
                  <div className="flex flex-col gap-2">
                    <p className="text-dv-muted text-xs sm:text-sm font-sans leading-relaxed">
                      Thinking process: reviewing pipeline and verification gates
                    </p>
                    <p className="text-dv-text text-sm sm:text-base font-sans leading-snug">
                      I will configure the build pipeline with verified release gates.
                    </p>
                  </div>

                  {/* Prompt bar */}
                  <div className="flex items-center gap-2">
                    <div className="flex min-w-0 flex-1 items-center rounded-lg bg-dv-surface px-3 py-2">
                      <span className="truncate text-dv-text text-xs sm:text-sm font-sans">
                        Automate our release workflow
                      </span>
                    </div>
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-dv-surface text-dv-text">
                      <SpinnerIcon size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
