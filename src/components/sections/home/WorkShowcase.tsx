import React from "react";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import ProjectCard, {
  ProjectCardProps,
} from "@/components/sections/home/ProjectCard";

const projects: ProjectCardProps[] = [
  {
    description: "Real-time operations platform for teams",
    categories: ["Software", "Dashboard"],
    imageSrc: "/images/operations-dashboard.jpg",
    imageAlt: "Operations platform dashboard preview",
    href: "/work/orbit-operations",
  },
  {
    description: "Atmospheric 3D exploration game world",
    categories: ["Game", "Interactive"],
    imageSrc: "/images/exploration-game.png",
    imageAlt: "Atmospheric 3D exploration game preview",
    href: "/work/afterlight-world",
  },
  {
    description: "Editorial storefront built for conversion",
    categories: ["Website", "E-commerce"],
    imageSrc: "/images/commerce-storefront.png",
    imageAlt: "Editorial commerce storefront preview",
    href: "/work/editorial-storefront",
  },
];

export default function WorkShowcase() {
  return (
    <section id="work" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-12 lg:gap-14">
        <Reveal
          y={16}
          className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="max-w-2xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
            Selected projects and build concepts
          </h2>

          <Button href="/work" variant="secondary">
            All projects
          </Button>
        </Reveal>

        <div className="dv-work-grid w-full grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.imageSrc}
              revealDelay={index * 0.09}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
