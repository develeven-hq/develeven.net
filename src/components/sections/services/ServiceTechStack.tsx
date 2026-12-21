import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";

export interface ServiceStandardItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface TechItem {
  name: string;
  role: string;
  iconSrc: string;
}

export interface ServiceTechStackProps {
  id?: string;
  heading: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
  standards: ServiceStandardItem[];
  techs: TechItem[];
}

export default function ServiceTechStack({
  id = "approach",
  heading,
  description,
  ctaText,
  ctaHref,
  standards,
  techs,
}: ServiceTechStackProps) {
  return (
    <section id={id} className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-14 lg:gap-16">
        {/* Top 12-Column Editorial Split */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal y={16} className="flex flex-col items-start gap-5">
              <h2 className="text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
                {heading}
              </h2>

              <p className="text-dv-lead text-base sm:text-lg font-normal font-sans leading-relaxed max-w-lg">
                {description}
              </p>

              {ctaText && ctaHref && (
                <div className="pt-1">
                  <Button href={ctaHref} variant="secondary">
                    {ctaText}
                  </Button>
                </div>
              )}
            </Reveal>
          </div>

          {/* Right Hairline Standards List */}
          <div className="lg:col-span-7 w-full border-t border-dv-border">
            {standards.map((item, index) => (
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
            {techs.map((tech) => (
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
