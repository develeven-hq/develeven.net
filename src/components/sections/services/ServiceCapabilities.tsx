import React from "react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export interface CapabilityCardItem {
  icon: React.ReactNode;
  label: string;
  statement: string;
}

export interface ServiceCapabilitiesProps {
  id?: string;
  heading?: string;
  description?: string;
  items: CapabilityCardItem[];
}

export default function ServiceCapabilities({
  id = "capabilities",
  heading = "What we build and deliver",
  description,
  items,
}: ServiceCapabilitiesProps) {
  return (
    <section id={id} className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-12 lg:gap-14">
        {/* Editorial Split Section Header */}
        <Reveal
          y={16}
          className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="max-w-2xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
            {heading}
          </h2>

          {description && (
            <p className="max-w-md text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed">
              {description}
            </p>
          )}
        </Reveal>

        {/* Feature Cards Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch">
          {items.map((item, index) => (
            <Reveal
              as="article"
              key={item.label}
              y={18}
              delay={(index % 3) * 0.07}
              className="w-full p-6 sm:p-7 bg-dv-card border border-dv-border rounded-2xl flex flex-col justify-between gap-8"
            >
              {/* Top: Neutral Icon Chip */}
              <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0">
                {item.icon}
              </div>

              {/* Bottom: Quiet Label + Primary Statement */}
              <div className="flex flex-col gap-2">
                <span className="text-dv-muted text-base font-normal font-sans tracking-normal">
                  {item.label}
                </span>
                <p className="text-dv-text text-base sm:text-lg font-normal font-sans leading-snug tracking-normal">
                  {item.statement}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
