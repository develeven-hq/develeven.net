import React from "react";
import ProjectCard, {
  ProjectCardProps,
} from "@/components/sections/home/ProjectCard";

const projects: ProjectCardProps[] = [
  {
    title: "Orbit",
    category: "Web platform",
    description:
      "A connected operations platform with real-time reporting, role-based access, and automated workflow handoffs built to replace fragmented spreadsheets.",
    imageSrc: "/images/operations-dashboard.jpg",
    imageAlt: "Orbit operations platform dashboard preview",
    href: "/#contact",
  },
  {
    title: "Afterlight",
    category: "3D game",
    description:
      "An atmospheric 3D exploration experience combining procedural environments, responsive gameplay mechanics, and scalable runtime systems.",
    imageSrc: "/images/exploration-game.png",
    imageAlt: "Afterlight atmospheric exploration game preview",
    href: "/#contact",
  },
];

export default function WorkShowcase() {
  return (
    <section id="work" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col items-center gap-16 lg:gap-20">
        <h2 className="text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-center">
          Selected projects and <br />
          build concepts
        </h2>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
