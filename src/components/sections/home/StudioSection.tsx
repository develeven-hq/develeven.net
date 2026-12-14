import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  TerminalIcon,
  CollaborationIcon,
  UptrendIcon,
} from "@/components/ui/Icons";

const STUDIO_TENETS = [
  {
    title: "Engineer-led",
    description:
      "Every scoping session, architectural decision, and technical review is led by practitioners writing production code.",
    icon: <TerminalIcon size={20} />,
  },
  {
    title: "Collaborative",
    description:
      "We work directly alongside your team with shared git repositories, clear sprint updates, and direct channel access.",
    icon: <CollaborationIcon size={20} />,
  },
  {
    title: "Long-term minded",
    description:
      "We build maintainable architectures, automated tests, and documentation your team can confidently take forward.",
    icon: <UptrendIcon size={20} />,
  },
];

export default function StudioSection() {
  return (
    <section id="studio" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-12 lg:gap-14">
        {/* Editorial Split Header on Page Canvas */}
        <Reveal
          y={16}
          className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="max-w-2xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
            Engineers by trade. Partners by nature.
          </h2>

          <p className="max-w-md text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed">
            DevEleven is an independent engineering studio working directly with teams who care about what they put into the world.
          </p>
        </Reveal>

        {/* 12-Column Asymmetric Studio Split */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Column: Natural Landscape Workspace Photo */}
          <Reveal
            as="article"
            y={18}
            duration={0.55}
            className="lg:col-span-7 relative w-full aspect-16/10 lg:aspect-auto lg:min-h-104 bg-dv-card border border-dv-border rounded-2xl overflow-hidden"
          >
            <Image
              src="/images/engineering-workspace.jpg"
              alt="DevEleven studio engineers collaborating"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />
          </Reveal>

          {/* Right Column: Dense Pillar Stack + CTA */}
          <Reveal
            y={18}
            delay={0.09}
            duration={0.55}
            className="lg:col-span-5 bg-dv-card border border-dv-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col divide-y divide-dv-border">
              {STUDIO_TENETS.map((tenet) => (
                <div
                  key={tenet.title}
                  className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0 mt-0.5">
                    {tenet.icon}
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <h3 className="text-dv-text text-base font-medium font-sans leading-snug">
                      {tenet.title}
                    </h3>
                    <p className="text-dv-lead text-sm font-normal font-sans leading-relaxed">
                      {tenet.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-dv-border flex items-center">
              <Button href="/#contact" variant="primary">
                Meet our team
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
