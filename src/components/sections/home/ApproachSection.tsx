import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  FoundationIcon,
  InspectIcon,
  ResilienceIcon,
  TerminalIcon,
} from "@/components/ui/Icons";

const STANDARDS = [
  {
    title: "Quality you can inspect",
    description:
      "Readable code, meaningful tests, and thoughtful reviews. No black boxes or shortcuts you inherit later.",
    icon: <InspectIcon size={20} />,
  },
  {
    title: "Resilience by design",
    description:
      "Security, accessibility, and performance engineered from day one instead of patched at the finish line.",
    icon: <ResilienceIcon size={20} />,
  },
  {
    title: "Built for the next chapter",
    description:
      "Practical architecture, clear documentation, and zero vendor lock-in so your team can take the codebase forward confidently.",
    icon: <FoundationIcon size={20} />,
  },
  {
    title: "Direct, transparent execution",
    description:
      "You talk directly to the practitioners writing production code, with shared repositories and transparent weekly milestones.",
    icon: <TerminalIcon size={20} />,
  },
];

const TECH_STACK = [
  { name: "React", role: "Frontend", iconSrc: "/icons/tech/react.svg" },
  {
    name: "TypeScript",
    role: "Type safety",
    iconSrc: "/icons/tech/typescript.svg",
  },
  { name: "Node.js", role: "Runtime", iconSrc: "/icons/tech/nodejs.svg" },
  { name: "Python", role: "AI & tooling", iconSrc: "/icons/tech/python.svg" },
  { name: "Unity", role: "Game engine", iconSrc: "/icons/tech/unity.svg" },
  { name: "AWS", role: "Cloud & infra", iconSrc: "/icons/tech/aws.svg" },
];

export default function ApproachSection() {
  return (
    <section id="approach" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-14 lg:gap-16">
        {/* Top 12-Column Editorial Split */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal y={16} className="flex flex-col items-start gap-5">
              <h2 className="text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
                The standards we follow to build reliable software
              </h2>

              <p className="text-dv-lead text-base sm:text-lg font-normal font-sans leading-relaxed max-w-lg">
                Software feels effortless when the engineering beneath it is disciplined, inspectable, and easy for your own team to evolve.
              </p>
            </Reveal>
          </div>

          {/* Right Hairline Standards List */}
          <div className="lg:col-span-7 w-full border-t border-dv-border">
            {STANDARDS.map((item, index) => (
              <Reveal
                as="article"
                key={item.title}
                y={14}
                delay={index * 0.06}
                duration={0.46}
                className="py-6 sm:py-7 border-b border-dv-border flex items-start gap-4 sm:gap-5"
              >
                <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0 mt-0.5">
                  {item.icon}
                </div>

                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-medium font-sans text-dv-text tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom Compact Tech Stack Rail */}
        <Reveal y={14} duration={0.5} className="w-full pt-8 border-t border-dv-border">
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className="px-4 py-3.5 rounded-xl bg-dv-card border border-dv-border flex items-center gap-3"
              >
                <Image
                  src={tech.iconSrc}
                  alt={tech.name}
                  width={28}
                  height={28}
                  unoptimized
                  className="w-7 h-7 object-contain shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium font-sans text-dv-text truncate">
                    {tech.name}
                  </span>
                  <span className="text-xs font-normal font-sans text-dv-muted truncate">
                    {tech.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
