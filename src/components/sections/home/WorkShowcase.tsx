import React from "react";
import ProjectCard, {
  ProjectCardProps,
} from "@/components/sections/home/ProjectCard";

const projects: ProjectCardProps[] = [
  {
    title: "Orbit",
    category: "Software",
    tone: "emerald",
    description:
      "A connected operations platform with real-time reporting, role-based access, and automated workflow handoffs built to replace fragmented spreadsheets.",
    imageSrc: "/images/operations-dashboard.jpg",
    imageAlt: "Orbit operations platform dashboard preview",
    href: "/#contact",
  },
  {
    title: "Afterlight",
    category: "Game",
    tone: "amber",
    description:
      "An atmospheric 3D exploration experience combining procedural environments, responsive gameplay mechanics, and scalable runtime systems.",
    imageSrc: "/images/exploration-game.png",
    imageAlt: "Afterlight atmospheric exploration game preview",
    href: "/#contact",
  },
  {
    title: "Meridian",
    category: "Website",
    tone: "indigo",
    description:
      "An editorial commerce storefront with instant collection filtering, responsive product previews, and a streamlined checkout flow built for conversion.",
    imageSrc: "/images/commerce-storefront.png",
    imageAlt: "Meridian editorial commerce storefront preview",
    href: "/#contact",
  },
];

export default function WorkShowcase() {
  return (
    <section id="work" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col gap-12 lg:gap-14">
        <h2 className="max-w-2xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left">
          Selected projects and build concepts
        </h2>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 items-stretch">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
