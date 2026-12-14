import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";

export interface ProjectCardProps {
  description: string;
  categories: string[];
  imageSrc: string;
  imageAlt: string;
  href?: string;
  linkLabel?: string;
  revealDelay?: number;
}

export default function ProjectCard({
  description,
  categories,
  imageSrc,
  imageAlt,
  href = "/#contact",
  linkLabel = "View project",
  revealDelay = 0,
}: ProjectCardProps) {
  return (
    <Reveal
      as="article"
      y={18}
      delay={revealDelay}
      duration={0.55}
      className="dv-project-card group w-full flex flex-col"
    >
      {/* Top: Standalone Media Thumbnail */}
      <div className="relative w-full aspect-16/10 bg-dv-surface border border-dv-border rounded-2xl overflow-hidden shrink-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </div>

      {/* Bottom: Short One-Line Description, Plain Categories & Action Link */}
      <div className="mt-6 flex flex-col items-start">
        <h3 className="text-dv-text text-xl sm:text-2xl font-normal font-sans tracking-tight leading-snug">
          {description}
        </h3>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-normal font-sans text-dv-muted">
          {categories.map((category) => (
            <span key={category}>{category}</span>
          ))}
        </div>

        <Link
          href={href}
          className="dv-card-link mt-2 inline-flex items-center gap-1 text-sm font-normal font-sans text-dv-text focus-visible:outline-none"
        >
          <span>{linkLabel}</span>
          <ChevronRightIcon
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
          />
        </Link>
      </div>
    </Reveal>
  );
}
