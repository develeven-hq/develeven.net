import type { Metadata } from "next";
import React from "react";
import ServiceHero from "@/components/sections/services/ServiceHero";
import ServiceCapabilities, {
  type CapabilityCardItem,
} from "@/components/sections/services/ServiceCapabilities";
import ServiceTechStack, {
  type ServiceStandardItem,
  type TechItem,
} from "@/components/sections/services/ServiceTechStack";
import FAQSection, { type FAQItem } from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import {
  EngineeringIcon,
  FoundationIcon,
  GameDevIcon,
  InspectIcon,
  LayersIcon,
  ResilienceIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Game Development",
  description:
    "Compelling worlds, responsive mechanics, and solid technical foundations from prototype to release. Engineered by DevEleven.",
};

const capabilities: CapabilityCardItem[] = [
  {
    icon: <GameDevIcon size={20} />,
    label: "Core gameplay mechanics",
    statement:
      "Tight character controllers, physics-driven interactions, and intuitive player controls.",
  },
  {
    icon: <InspectIcon size={20} />,
    label: "Playable prototyping",
    statement:
      "Fast vertical slices to test and validate fun, pacing, and mechanics before scaling production.",
  },
  {
    icon: <LayersIcon size={20} />,
    label: "Multiplatform support",
    statement:
      "Consistent performance, responsive UI, and custom control schemes across PC, Mac, and mobile.",
  },
  {
    icon: <FoundationIcon size={20} />,
    label: "Systems & architecture",
    statement:
      "Clean inventory, quest, progression, and save systems designed to be easily expanded.",
  },
  {
    icon: <EngineeringIcon size={20} />,
    label: "Backend & telemetry",
    statement:
      "Cloud saves, leaderboards, player analytics, and game server integrations.",
  },
  {
    icon: <ResilienceIcon size={20} />,
    label: "Profiling & optimization",
    statement:
      "Frame-rate stabilization, asset optimization, and memory management for smooth performance.",
  },
];

const gameStandards: ServiceStandardItem[] = [
  {
    title: "Playable builds early",
    description:
      "We validate core loops, controls, and feel in playable slices before investing heavily in content or tooling.",
    icon: <GameDevIcon size={20} />,
  },
  {
    title: "Modular gameplay systems",
    description:
      "Inventory, save states, dialogue, and progression systems are decoupled so designers can iterate without regressions.",
    icon: <FoundationIcon size={20} />,
  },
  {
    title: "Measured frame-rate stability",
    description:
      "Continuous profiling of draw calls, allocations, and load times keeps gameplay responsive across target devices.",
    icon: <ResilienceIcon size={20} />,
  },
];

const gameTechs: TechItem[] = [
  { name: "Unity", role: "Game engine", iconSrc: "/icons/tech/unity.svg" },
  { name: "C#", role: "Programming", iconSrc: "/icons/tech/csharp.svg" },
  { name: "Blender", role: "3D assets", iconSrc: "/icons/tech/blender.svg" },
  { name: "OpenGL", role: "Rendering", iconSrc: "/icons/tech/opengl.svg" },
  {
    name: "Python",
    role: "Pipeline & tools",
    iconSrc: "/icons/tech/python.svg",
  },
  { name: "AWS", role: "Game backend", iconSrc: "/icons/tech/aws.svg" },
];

const gameFaqs: FAQItem[] = [
  {
    question: "Which game engines do you specialize in?",
    answer:
      "We primarily develop in Unity using C# for 2D, 3D, and cross-platform projects. We also build custom web-based interactive experiences using Three.js and WebGL.",
  },
  {
    question: "Can you help with just game programming or full development?",
    answer:
      "Both. We can serve as your full-cycle development team (prototype to launch) or provide specialized technical engineering to implement complex game systems.",
  },
  {
    question: "Do you build for mobile, PC, or web?",
    answer:
      "We build for PC (Steam), Mac, iOS, Android, and web browsers, ensuring responsive input schemes and smooth frame rates across each platform.",
  },
  {
    question: "How do you test game balance and performance?",
    answer:
      "We perform regular profiling passes on target hardware, measure draw calls and memory allocations, and run iterative playtests to fine-tune pacing.",
  },
  {
    question: "Can you take over an in-progress game project?",
    answer:
      "Yes. We can audit your existing Unity project, refactor buggy systems, optimize frame rates, and guide the title to completion.",
  },
];

export default function GameDevelopmentPage() {
  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      <ServiceHero
        title={
          <>
            Games engineered with
            <br />
            feel and precision.
          </>
        }
        lead="Responsive gameplay systems, expressive 2D and 3D worlds, and dependable runtime architecture from playable prototype to release."
        primaryCtaText="Start a project"
        primaryCtaHref="#contact"
        secondaryCtaText="Explore our work"
        secondaryCtaHref="/#work"
        windowTitle="afterlight / runtime-preview"
        windowTag="Game development"
        highlights={[
          "Playable vertical slices early in production",
          "Frame-rate and memory profiling on target devices",
          "Modular systems built for expansion and updates",
        ]}
        media={{
          src: "/images/exploration-game.png",
          alt: "3D exploration game preview built by DevEleven",
        }}
      />
      <ServiceCapabilities
        heading="What we build and deliver"
        description="End-to-end engineering support from tight core prototypes to multiplatform releases."
        items={capabilities}
      />
      <ServiceTechStack
        heading="How we build stable game runtimes"
        description="Disciplined gameplay engineering, clean asset pipelines, and predictable performance from first slice to ship."
        ctaText="See selected work"
        ctaHref="/#work"
        standards={gameStandards}
        techs={gameTechs}
      />
      <FAQSection
        id="faq"
        faqs={gameFaqs}
        description="Answers on engines, target platforms, co-development, and performance testing."
        bgVariant="band"
      />
      <ContactSection
        headline={
          <>
            Got a game in mind?
            <br />
            Let’s make it playable.
          </>
        }
      />
    </div>
  );
}
