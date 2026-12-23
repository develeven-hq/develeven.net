"use client";

import React, { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import Button from "@/components/ui/Button";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { MOTION_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import {
  WORK_FILTERS,
  WORK_PROJECTS,
  type WorkDiscipline,
} from "@/components/sections/work/workData";

export default function WorkGallery() {
  const baseId = useId();
  const [activeFilter, setActiveFilter] = useState<WorkDiscipline>("all");
  const tabRefs = useRef<Record<WorkDiscipline, HTMLButtonElement | null>>({
    all: null,
    website: null,
    software: null,
    game: null,
  });

  const filteredProjects =
    activeFilter === "all"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((project) => project.discipline === activeFilter);

  const selectFilter = (id: WorkDiscipline, focusTab = false) => {
    setActiveFilter(id);
    if (focusTab) {
      tabRefs.current[id]?.focus();
    }
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % WORK_FILTERS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + WORK_FILTERS.length) % WORK_FILTERS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = WORK_FILTERS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectFilter(WORK_FILTERS[nextIndex].id, true);
    }
  };

  const projectCountLabel =
    filteredProjects.length === 1
      ? "1 project"
      : `${filteredProjects.length} projects`;

  return (
    <section className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 flex flex-col gap-12 lg:gap-14">
        {/* Top Split Editorial Header */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <Reveal
            trigger="mount"
            y={12}
            duration={0.45}
            className="lg:col-span-7"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans leading-[1.03] tracking-tight text-dv-text text-left">
              Selected projects
              <br />
              and build concepts.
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
              A closer look at how we architect fast websites, custom software
              platforms, and interactive 3D worlds from scope to launch.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="#contact" variant="primary">
                Start a project
              </Button>
              <Button href="/pricing" variant="secondary">
                View pricing
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Filter Bar */}
        <Reveal
          trigger="mount"
          y={16}
          delay={0.14}
          duration={0.5}
          className="w-full flex flex-col gap-10 lg:gap-12"
        >
          <div className="w-full flex flex-wrap items-center justify-between gap-4 border-b border-dv-border">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="dv-tablist-scroll flex items-center gap-1.5 overflow-x-auto"
            >
              {WORK_FILTERS.map((filter, index) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    ref={(el) => {
                      tabRefs.current[filter.id] = el;
                    }}
                    id={`${baseId}-tab-${filter.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectFilter(filter.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`relative shrink-0 inline-flex items-center px-4 py-3 text-sm sm:text-base font-medium font-sans transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-t-lg ${
                      isSelected
                        ? "text-dv-text"
                        : "text-dv-muted hover:text-dv-text"
                    }`}
                  >
                    <span>{filter.label}</span>
                    {isSelected && (
                      <motion.span
                        layoutId={`${baseId}-work-filter-indicator`}
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-dv-text forced-colors:bg-[Highlight]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="text-sm font-normal font-sans text-dv-muted pb-3 sm:pb-0">
              {projectCountLabel}
            </span>
          </div>

          {/* 2-Column Editorial Project Grid */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFilter}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${activeFilter}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: MOTION_EASE }}
              className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-stretch"
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.slug}
                  className="dv-project-card group w-full flex flex-col"
                >
                  <div className="relative w-full aspect-16/10 bg-dv-surface border border-dv-border rounded-2xl overflow-hidden shrink-0">
                    <Image
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                    />
                  </div>

                  <div className="mt-6 flex flex-col items-start">
                    <div className="w-full flex items-baseline justify-between gap-4">
                      <h2 className="text-xl sm:text-2xl font-normal font-sans tracking-tight leading-snug text-dv-text">
                        {project.description}
                      </h2>
                      <span className="text-sm font-normal font-sans text-dv-muted shrink-0">
                        {project.year}
                      </span>
                    </div>

                    <p className="mt-2 text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed max-w-xl">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-normal font-sans text-dv-muted">
                      {project.categories.map((category) => (
                        <span key={category}>{category}</span>
                      ))}
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      className="dv-card-link mt-3 inline-flex items-center gap-1 text-sm font-medium font-sans text-dv-text focus-visible:outline-none"
                    >
                      <span>View project</span>
                      <ChevronRightIcon
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
