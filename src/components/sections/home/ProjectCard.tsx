import React from "react";
import Image from "next/image";
import { ArrowRight } from "@/components/ui/Icons";

export interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
}

export default function ProjectCard({
  title,
  category,
  description,
  imageSrc,
  imageAlt,
  href = "/#contact",
}: ProjectCardProps) {
  return (
    <article className="dv-project-card group w-full h-full bg-dv-card rounded-2xl overflow-hidden flex flex-col justify-between">
      {/* Top: Full-Bleed Project Image */}
      <div className="relative w-full aspect-16/10 bg-dv-surface overflow-hidden shrink-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 50vw"
          className="dv-project-media object-cover object-center"
        />
      </div>

      {/* Bottom: Title, Category Cue & Description */}
      <div className="p-6 sm:p-7 lg:p-8 flex flex-col flex-1 justify-end gap-2.5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-dv-text text-lg sm:text-xl font-medium font-sans tracking-tight leading-snug">
            <a href={href} className="dv-card-link focus-visible:outline-none">
              {title}
            </a>
          </h3>
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 text-dv-muted group-hover:text-dv-text text-xs sm:text-sm font-normal font-sans transition-colors duration-200 shrink-0"
          >
            <span>{category}</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </span>
        </div>

        <p className="text-dv-muted text-sm sm:text-base font-normal font-sans leading-relaxed">
          {description}
        </p>
      </div>
    </article>
  );
}
