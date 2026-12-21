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
  CommerceIcon,
  CustomSoftwareIcon,
  FoundationIcon,
  InspectIcon,
  LayersIcon,
  ResilienceIcon,
  WebDevIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Website Development",
  description:
    "Fast, accessible websites and web apps built for performance, search, and scale. Engineered by DevEleven.",
};

const capabilities: CapabilityCardItem[] = [
  {
    icon: <WebDevIcon size={20} />,
    label: "Marketing & brand sites",
    statement:
      "Fast, accessible websites built to reflect your brand and convert visitors.",
  },
  {
    icon: <CustomSoftwareIcon size={20} />,
    label: "Web applications",
    statement:
      "Dynamic client portals, dashboards, and internal platforms built with React and TypeScript.",
  },
  {
    icon: <LayersIcon size={20} />,
    label: "Content management",
    statement:
      "Flexible headless CMS setups so your team can edit and publish without developer bottlenecks.",
  },
  {
    icon: <CommerceIcon size={20} />,
    label: "E-commerce",
    statement:
      "Frictionless storefronts with secure checkout, Stripe integration, and simple order flows.",
  },
  {
    icon: <InspectIcon size={20} />,
    label: "Performance & SEO",
    statement:
      "Clean semantic markup, optimized load times, and structured data so search engines index you first.",
  },
  {
    icon: <FoundationIcon size={20} />,
    label: "Codebase refactors",
    statement:
      "Auditing, untangling, and speeding up existing sites without having to start over from scratch.",
  },
];

const webStandards: ServiceStandardItem[] = [
  {
    title: "Structured from day one",
    description:
      "Semantic HTML, responsive type scales, and clean component architecture ensure your site stays fast as pages are added.",
    icon: <InspectIcon size={20} />,
  },
  {
    title: "Built for your content team",
    description:
      "We wire practical CMS schemas and preview flows so non-technical editors can update copy, media, and pages safely.",
    icon: <LayersIcon size={20} />,
  },
  {
    title: "Clean launch and handover",
    description:
      "Every release goes through Core Web Vitals, accessibility, and SEO checks, followed by clear docs and full repository ownership.",
    icon: <ResilienceIcon size={20} />,
  },
];

const webTechs: TechItem[] = [
  { name: "React", role: "Frontend", iconSrc: "/icons/tech/react.svg" },
  { name: "Next.js", role: "Framework", iconSrc: "/icons/tech/nextjs.svg" },
  {
    name: "TypeScript",
    role: "Type safety",
    iconSrc: "/icons/tech/typescript.svg",
  },
  {
    name: "Tailwind CSS",
    role: "Styling",
    iconSrc: "/icons/tech/tailwindcss.svg",
  },
  {
    name: "PostgreSQL",
    role: "Database",
    iconSrc: "/icons/tech/postgresql.svg",
  },
  { name: "AWS", role: "Cloud & infra", iconSrc: "/icons/tech/aws.svg" },
];

const webFaqs: FAQItem[] = [
  {
    question: "What tech stack do you recommend for new websites?",
    answer:
      "We build primarily with Next.js, React, TypeScript, and Tailwind CSS. It gives great performance, clean developer ergonomics, and long-term maintainability.",
  },
  {
    question: "How long does a website development project take?",
    answer:
      "A typical marketing website takes 2 to 4 weeks. Larger platforms with CMS or e-commerce integrations usually take 4 to 8 weeks.",
  },
  {
    question: "Will our team be able to update content directly?",
    answer:
      "Yes. We integrate easy-to-use headless CMS tools (like Sanity or Strapi) so your team can edit copy and images without touching code.",
  },
  {
    question: "Can you improve or fix our existing website?",
    answer:
      "Yes. We regularly take over and improve existing codebases - whether that means fixing speed issues, updating components, or migrating to Next.js.",
  },
  {
    question: "Will we own the code when the project finishes?",
    answer:
      "Yes. Full ownership of all code, assets, and documentation belongs to you from day one. No lock-in.",
  },
];

export default function WebDevelopmentPage() {
  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      <ServiceHero
        title={
          <>
            Websites built to
            <br />
            perform and scale.
          </>
        }
        lead="Fast, accessible websites and digital storefronts built with clean semantics, sub-second page loads, and maintainable code."
        primaryCtaText="Start a project"
        primaryCtaHref="#contact"
        secondaryCtaText="View pricing"
        secondaryCtaHref="/pricing#websites"
        windowTitle="develeven.net / web-development"
        windowTag="Website development"
        highlights={[
          "Sub-second loads and clean Core Web Vitals",
          "Accessible semantic markup and technical SEO",
          "Full code ownership with zero vendor lock-in",
        ]}
        media={{
          src: "/images/web-dev-showcase.jpg",
          alt: "Website development showcase built by DevEleven",
        }}
      />
      <ServiceCapabilities
        heading="What we build and deliver"
        description="Focused scope covering brand sites, storefronts, CMS setups, and web apps without bloat."
        items={capabilities}
      />
      <ServiceTechStack
        heading="How we engineer reliable web builds"
        description="Disciplined front-end craft and straightforward tooling so your site remains quick to load and easy to evolve."
        ctaText="Compare packages"
        ctaHref="/pricing"
        standards={webStandards}
        techs={webTechs}
      />
      <FAQSection
        id="faq"
        faqs={webFaqs}
        description="Straight answers on timelines, stack choices, CMS editing, and ownership."
        bgVariant="band"
      />
      <ContactSection
        headline={
          <>
            Big ambition?
            <br />
            Let’s build your website.
          </>
        }
      />
    </div>
  );
}
