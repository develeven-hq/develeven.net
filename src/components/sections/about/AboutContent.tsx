import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  ChevronRightIcon,
  CollaborationIcon,
  InspectIcon,
  TerminalIcon,
  UptrendIcon,
} from "@/components/ui/Icons";
import {
  CORE_FOCUS,
  STUDIO_FACTS,
  STUDIO_PRINCIPLES,
  type StudioPrinciple,
} from "@/components/sections/about/aboutData";

const PRINCIPLE_ICONS: Record<
  StudioPrinciple["id"],
  React.ComponentType<{ size?: number | string; className?: string }>
> = {
  "engineer-led": TerminalIcon,
  "small-teams": CollaborationIcon,
  inspectable: InspectIcon,
  "long-term": UptrendIcon,
};

export default function AboutContent() {
  return (
    <>
      {/* Editorial Hero + Clean Studio Workspace Photo */}
      <section className="w-full bg-dv-bg">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 flex flex-col gap-10 lg:gap-12">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <Reveal
              trigger="mount"
              y={12}
              duration={0.45}
              className="lg:col-span-7"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans leading-[1.03] tracking-tight text-dv-text text-left">
                An independent studio
                <br />
                built around craft.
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
                DevEleven is an engineer-led studio partnering with founders and
                teams to build reliable websites, custom software, and games.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button href="/contact" variant="primary">
                  Start a project
                </Button>
                <Button href="/work" variant="secondary">
                  Explore our work
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Clean Framed Photo + 3-Column Hairline Facts Strip */}
          <Reveal
            trigger="mount"
            y={18}
            delay={0.14}
            duration={0.55}
            className="w-full rounded-2xl border border-dv-border bg-dv-bg overflow-hidden"
          >
            <div className="relative w-full aspect-16/10 sm:aspect-16/9 bg-dv-card overflow-hidden">
              <Image
                src="/images/engineering-workspace.jpg"
                alt="DevEleven studio engineers collaborating"
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1312px"
                className="object-cover object-center"
              />
            </div>

            <dl className="w-full bg-dv-bg border-t border-dv-border grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dv-border">
              {STUDIO_FACTS.map((fact) => (
                <div key={fact.label} className="px-6 py-4 flex flex-col gap-1">
                  <dt className="text-xs font-medium font-sans text-dv-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm sm:text-base font-medium font-sans text-dv-text">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Sticky 5/7 Editorial Principles Section */}
      <section className="w-full bg-dv-bg">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal y={16} className="flex flex-col items-start gap-5">
                <h2 className="text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
                  How we think about building software
                </h2>

                <p className="text-dv-lead text-base sm:text-lg font-normal font-sans leading-relaxed max-w-lg">
                  Good software comes from calm engineering habits: honest scope,
                  direct communication, and code anyone can pick up later.
                </p>

                <div className="pt-1">
                  <Button href="/services" variant="secondary">
                    Explore services
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 w-full border-t border-dv-border">
              {STUDIO_PRINCIPLES.map((item, index) => {
                const IconComponent = PRINCIPLE_ICONS[item.id];
                return (
                  <Reveal
                    as="article"
                    key={item.id}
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
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed max-w-2xl">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Core Focus Strip */}
      <section className="w-full bg-dv-bg">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-12 lg:gap-14">
          <Reveal
            y={16}
            className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <h2 className="max-w-2xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
              What we focus on
            </h2>

            <Button href="/pricing" variant="secondary">
              View pricing
            </Button>
          </Reveal>

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 items-stretch">
            {CORE_FOCUS.map((item, index) => (
              <Reveal
                as="article"
                key={item.href}
                y={18}
                delay={index * 0.07}
                className="w-full p-6 sm:p-7 bg-dv-card border border-dv-border rounded-2xl flex flex-col justify-between gap-8"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-dv-muted text-base font-normal font-sans tracking-normal">
                    {item.label}
                  </span>
                  <p className="text-dv-text text-base sm:text-lg font-normal font-sans leading-snug tracking-normal">
                    {item.statement}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium font-sans text-dv-lead hover:text-dv-text transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md w-fit"
                >
                  <span>Explore</span>
                  <ChevronRightIcon
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
