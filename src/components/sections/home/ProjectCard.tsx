import React from "react";
import Image from "next/image";

export type ProjectTone = "indigo" | "emerald" | "amber" | "violet" | "cyan";

export interface ProjectCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
  category?: string;
  tone?: ProjectTone;
}

export default function ProjectCard({
  title,
  description,
  imageSrc,
  imageAlt,
  href = "/#contact",
  category,
}: ProjectCardProps) {
  return (
    <article className="dv-project-card group w-full h-full bg-dv-card border border-dv-border rounded-2xl overflow-hidden flex flex-col justify-between">
      {/* Top: Full-Bleed Project Image */}
      <div className="relative w-full aspect-16/10 bg-dv-surface border-b border-dv-border overflow-hidden shrink-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 33vw"
          className="dv-project-media object-cover object-center"
        />
      </div>

      {/* Bottom: Category, Title & Description */}
      <div className="p-6 sm:p-7 lg:p-8 flex flex-col flex-1 justify-start gap-2.5">
        {category && (
          <span className="text-xs font-medium font-sans text-dv-muted">
            {category}
          </span>
        )}

        <h3 className="text-dv-text text-lg sm:text-xl font-medium font-sans tracking-tight leading-snug">
          <a href={href} className="dv-card-link focus-visible:outline-none">
            {title}
          </a>
        </h3>

        <p className="text-dv-muted text-sm sm:text-base font-normal font-sans leading-relaxed">
          {description}
        </p>
      </div>
    </article>
  );
}
