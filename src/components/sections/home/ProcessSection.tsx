import React from "react";
import {
  InspectIcon,
  FoundationIcon,
  CustomSoftwareIcon,
  ResilienceIcon,
} from "@/components/ui/Icons";

const STEPS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We ask better questions. Together, we define the problem, the users, and what success actually looks like.",
    deliverable: "Project brief + roadmap",
    icon: <InspectIcon size={20} />,
  },
  {
    number: "02",
    title: "Architect",
    description:
      "We shape the experience and the system behind it. Prototypes and technical decisions make the plan tangible.",
    deliverable: "Prototype + technical plan",
    icon: <FoundationIcon size={20} />,
  },
  {
    number: "03",
    title: "Build & validate",
    description:
      "We work in focused iterations. You see progress, test real functionality, and help steer every release.",
    deliverable: "Working software + tests",
    icon: <CustomSoftwareIcon size={20} />,
  },
  {
    number: "04",
    title: "Launch & evolve",
    description:
      "We deploy with care, hand over with clarity, and keep improving what matters as your product grows.",
    deliverable: "Release + ongoing support",
    icon: <ResilienceIcon size={20} />,
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-12 lg:gap-14">
        <h2 className="max-w-2xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
          Our development process from idea to launch
        </h2>

        {/* 4-Stage Pipeline Rail */}
        <div className="relative w-full">
          {/* Desktop Horizontal Track Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-dv-border pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
            {STEPS.map((step) => (
              <div key={step.number} className="flex flex-col">
                {/* Top Stage Node Row */}
                <div className="flex items-center mb-4">
                  <div className="bg-dv-bg pr-3 inline-flex items-center gap-2.5">
                    <div className="size-10 rounded-xl bg-dv-surface text-dv-text flex items-center justify-center shrink-0">
                      {step.icon}
                    </div>
                    <span className="text-sm font-semibold font-sans text-dv-text">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Compact Stage Card */}
                <article className="flex-1 p-5 sm:p-6 rounded-2xl bg-dv-card border border-dv-border flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-dv-text text-lg sm:text-xl font-medium font-sans leading-snug tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-dv-lead text-sm sm:text-base font-normal font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-dv-border">
                    <span className="text-xs sm:text-sm font-medium font-sans text-dv-text">
                      {step.deliverable}
                    </span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
