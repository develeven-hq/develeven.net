import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import {
  CheckIcon,
  ChevronRightIcon,
  FoundationIcon,
  InspectIcon,
  ResilienceIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import ContactSection from "@/components/sections/ContactSection";
import {
  WORK_PROJECTS,
  getWorkProjectBySlug,
} from "@/components/sections/work/workData";

const APPROACH_ICONS = [InspectIcon, FoundationIcon, ResilienceIcon];

export function generateStaticParams() {
  return WORK_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getWorkProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function WorkProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getWorkProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = WORK_PROJECTS.filter(
    (item) => item.slug !== project.slug
  ).slice(0, 2);

  const techGridCols =
    project.techs.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5";

  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      {/* Hero & Framed Project Preview */}
      <section className="w-full bg-dv-bg">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-6 lg:gap-8">
            <Reveal trigger="mount" y={8} duration={0.35}>
              <Link
                href="/work"
                className="group inline-flex items-center gap-1.5 text-sm font-medium font-sans text-dv-muted hover:text-dv-text transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md"
              >
                <ChevronRightIcon
                  size={15}
                  className="rotate-180 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                />
                <span>All work</span>
              </Link>
            </Reveal>

            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <Reveal
                trigger="mount"
                y={12}
                duration={0.45}
                className="lg:col-span-7"
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-sans leading-[1.05] tracking-tight text-dv-text text-left">
                  {project.description}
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
                  {project.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Button href="#contact" variant="primary">
                    Start a similar project
                  </Button>
                  <Button href={project.serviceHref} variant="secondary">
                    {project.serviceLabel}
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Framed Media Showcase with Bottom Metadata Strip */}
          <Reveal
            trigger="mount"
            y={18}
            delay={0.14}
            duration={0.55}
            className="w-full rounded-2xl border border-dv-border bg-dv-bg overflow-hidden"
          >
            <div className="relative w-full aspect-16/10 sm:aspect-16/9 bg-dv-card overflow-hidden">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                unoptimized
                priority
                sizes="(max-width: 1440px) 100vw, 1312px"
                className="object-cover object-center"
              />
            </div>

            <dl className="w-full bg-dv-bg border-t border-dv-border grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dv-border">
              <div className="px-6 py-4 flex flex-col gap-1">
                <dt className="text-xs font-medium font-sans text-dv-muted">
                  Scope
                </dt>
                <dd className="text-sm sm:text-base font-medium font-sans text-dv-text">
                  {project.scope}
                </dd>
              </div>
              <div className="px-6 py-4 flex flex-col gap-1">
                <dt className="text-xs font-medium font-sans text-dv-muted">
                  Timeline
                </dt>
                <dd className="text-sm sm:text-base font-medium font-sans text-dv-text">
                  {project.timeline}
                </dd>
              </div>
              <div className="px-6 py-4 flex flex-col gap-1">
                <dt className="text-xs font-medium font-sans text-dv-muted">
                  Categories
                </dt>
                <dd className="text-sm sm:text-base font-medium font-sans text-dv-text">
                  {project.categories.join(", ")}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Editorial Case Study Split & Tech Stack Rail */}
      <section className="w-full bg-dv-bg">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-14 lg:gap-16">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Sticky Challenge & Deliverables */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal y={16} className="flex flex-col items-start gap-6">
                <div className="flex flex-col gap-4">
                  <h2 className="text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
                    The challenge
                  </h2>
                  <p className="text-dv-lead text-base sm:text-lg font-normal font-sans leading-relaxed max-w-lg">
                    {project.challenge}
                  </p>
                </div>

                <div className="w-full pt-6 border-t border-dv-border flex flex-col gap-3">
                  <span className="text-sm font-medium font-sans text-dv-muted">
                    Deliverables
                  </span>
                  <ul className="flex flex-col gap-2.5">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon
                          size={15}
                          className="text-dv-text shrink-0 mt-0.5"
                        />
                        <span className="text-sm sm:text-base font-normal font-sans text-dv-lead leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Right Hairline Approach Breakdown */}
            <div className="lg:col-span-7 w-full border-t border-dv-border">
              {project.approach.map((step, index) => {
                const IconComponent =
                  APPROACH_ICONS[index % APPROACH_ICONS.length];
                return (
                  <Reveal
                    as="article"
                    key={step.title}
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
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed max-w-2xl">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Compact Horizontal Tech Stack Rail */}
          <Reveal
            y={14}
            duration={0.5}
            className="w-full pt-8 border-t border-dv-border"
          >
            <div
              className={`w-full grid grid-cols-2 sm:grid-cols-3 ${techGridCols} gap-3`}
            >
              {project.techs.map((tech) => (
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

      {/* More Selected Work (Single Tinted Band) */}
      <section className="w-full bg-dv-band">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-12 lg:gap-14">
          <Reveal
            y={16}
            className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <h2 className="max-w-2xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
              More selected work
            </h2>
            <Button href="/work" variant="secondary">
              All work
            </Button>
          </Reveal>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {relatedProjects.map((other, index) => (
              <Reveal
                as="article"
                key={other.slug}
                y={18}
                delay={index * 0.08}
                duration={0.52}
                className="dv-project-card group w-full flex flex-col"
              >
                <div className="relative w-full aspect-16/10 bg-dv-band-card border border-dv-surface-border rounded-2xl overflow-hidden shrink-0">
                  <Image
                    src={other.imageSrc}
                    alt={other.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                </div>

                <div className="mt-5 flex flex-col items-start">
                  <h3 className="text-xl sm:text-2xl font-normal font-sans tracking-tight leading-snug text-dv-text">
                    {other.description}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-normal font-sans text-dv-muted">
                    {other.categories.map((category) => (
                      <span key={category}>{category}</span>
                    ))}
                  </div>
                  <Link
                    href={`/work/${other.slug}`}
                    className="dv-card-link mt-2.5 inline-flex items-center gap-1 text-sm font-medium font-sans text-dv-text focus-visible:outline-none"
                  >
                    <span>View project</span>
                    <ChevronRightIcon
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection
        headline={
          <>
            Have a similar build in mind?
            <br />
            Let’s talk scope.
          </>
        }
      />
    </div>
  );
}
