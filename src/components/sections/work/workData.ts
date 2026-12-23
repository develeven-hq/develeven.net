import type { FAQItem } from "@/components/sections/FAQSection";

export type WorkDiscipline = "all" | "website" | "software" | "game";

export interface WorkTechItem {
  name: string;
  role: string;
  iconSrc: string;
}

export interface WorkApproachStep {
  title: string;
  description: string;
}

export interface WorkProject {
  slug: string;
  title: string;
  description: string;
  summary: string;
  discipline: Exclude<WorkDiscipline, "all">;
  categories: string[];
  year: string;
  scope: string;
  timeline: string;
  serviceHref: string;
  serviceLabel: string;
  imageSrc: string;
  imageAlt: string;
  challenge: string;
  approach: WorkApproachStep[];
  deliverables: string[];
  techs: WorkTechItem[];
}

export const WORK_FILTERS: ReadonlyArray<{
  id: WorkDiscipline;
  label: string;
}> = [
  { id: "all", label: "All" },
  { id: "website", label: "Websites" },
  { id: "software", label: "Custom software" },
  { id: "game", label: "Games" },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "orbit-operations",
    title: "Orbit operations platform",
    description: "Real-time operations platform for teams",
    summary:
      "A unified web console replacing manual spreadsheets and scattered alerts with typed APIs, live status views, and role-based workflows.",
    discipline: "software",
    categories: ["Software", "Dashboard"],
    year: "2026",
    scope: "Custom software",
    timeline: "8 weeks",
    serviceHref: "/services/custom-software",
    serviceLabel: "Explore custom software",
    imageSrc: "/images/operations-dashboard.jpg",
    imageAlt: "Operations platform dashboard preview",
    challenge:
      "Operations teams were jumping between disconnected sheets, chat threads, and manual exports just to track daily status. They needed one dependable workspace with clear permissions and fast search.",
    approach: [
      {
        title: "Structured data model first",
        description:
          "Mapped entities, audit logs, and role permissions in PostgreSQL before building screens so every view reads from one reliable source.",
      },
      {
        title: "Typed end-to-end APIs",
        description:
          "Shared TypeScript contracts between the Node.js backend and React console eliminated guesswork and reduced regression bugs during iteration.",
      },
      {
        title: "Calm, scannable dashboard UI",
        description:
          "Designed dense operational views with clear hierarchy, predictable filters, and fast keyboard navigation without visual clutter.",
      },
    ],
    deliverables: [
      "Role-based web console and admin views",
      "Typed REST API and PostgreSQL schema",
      "Automated test coverage on core workflows",
      "Deployment setup and handover docs",
    ],
    techs: [
      {
        name: "TypeScript",
        role: "Type safety",
        iconSrc: "/icons/tech/typescript.svg",
      },
      { name: "React", role: "Frontend", iconSrc: "/icons/tech/react.svg" },
      { name: "Node.js", role: "Runtime", iconSrc: "/icons/tech/nodejs.svg" },
      {
        name: "PostgreSQL",
        role: "Database",
        iconSrc: "/icons/tech/postgresql.svg",
      },
      { name: "AWS", role: "Cloud & infra", iconSrc: "/icons/tech/aws.svg" },
    ],
  },
  {
    slug: "afterlight-world",
    title: "Afterlight 3D exploration",
    description: "Atmospheric 3D exploration game world",
    summary:
      "An atmospheric 3D exploration prototype and runtime built around responsive movement, modular level streaming, and consistent frame pacing.",
    discipline: "game",
    categories: ["Game", "Interactive"],
    year: "2026",
    scope: "Game development",
    timeline: "10 weeks",
    serviceHref: "/services/game-development",
    serviceLabel: "Explore game development",
    imageSrc: "/images/exploration-game.png",
    imageAlt: "Atmospheric 3D exploration game preview",
    challenge:
      "The concept demanded moody lighting and open environments while keeping controls crisp and frame rates steady on mid-range hardware. Early scenes struggled with draw-call spikes and sluggish traversal.",
    approach: [
      {
        title: "Playable vertical slice early",
        description:
          "Built a tight traversal and lighting sandbox first to validate game feel, camera pacing, and environmental scale before expanding levels.",
      },
      {
        title: "Modular world and save systems",
        description:
          "Separated interaction triggers, checkpoints, and scene loading into clean C# modules so content could grow without brittle dependencies.",
      },
      {
        title: "Targeted profiling passes",
        description:
          "Audited draw calls, asset budgets, and memory allocations in Unity to lock in responsive frame pacing across test machines.",
      },
    ],
    deliverables: [
      "Playable 3D exploration vertical slice",
      "Responsive character controller and camera rig",
      "Modular C# save and trigger systems",
      "Asset optimization and profiling report",
    ],
    techs: [
      { name: "Unity", role: "Game engine", iconSrc: "/icons/tech/unity.svg" },
      { name: "C#", role: "Programming", iconSrc: "/icons/tech/csharp.svg" },
      { name: "Blender", role: "3D assets", iconSrc: "/icons/tech/blender.svg" },
      { name: "OpenGL", role: "Rendering", iconSrc: "/icons/tech/opengl.svg" },
    ],
  },
  {
    slug: "editorial-storefront",
    title: "Editorial commerce storefront",
    description: "Editorial storefront built for conversion",
    summary:
      "A fast, accessible e-commerce storefront pairing clean editorial product storytelling with streamlined cart, filtering, and Stripe checkout.",
    discipline: "website",
    categories: ["Website", "E-commerce"],
    year: "2026",
    scope: "Website development",
    timeline: "5 weeks",
    serviceHref: "/services/web-development",
    serviceLabel: "Explore web development",
    imageSrc: "/images/commerce-storefront.png",
    imageAlt: "Editorial commerce storefront preview",
    challenge:
      "Off-the-shelf store templates felt rigid, loaded slowly on mobile, and buried key product details behind crowded popups. The brand needed editorial restraint with a fast, frictionless checkout path.",
    approach: [
      {
        title: "Mobile-first browsing and cart",
        description:
          "Designed crisp product cards, predictable category filters, and a slide-over cart that stays responsive on slow mobile connections.",
      },
      {
        title: "Server-rendered product pages",
        description:
          "Used Next.js server rendering and image optimization to keep catalog pages fast, accessible, and properly indexed by search engines.",
      },
      {
        title: "Reliable checkout integration",
        description:
          "Wired clean inventory checks, order confirmation states, and payment webhooks backed by PostgreSQL for transparent order tracking.",
      },
    ],
    deliverables: [
      "Custom storefront and product detail pages",
      "Category filtering and responsive cart drawer",
      "Checkout and order confirmation workflow",
      "Technical SEO and Core Web Vitals tuning",
    ],
    techs: [
      { name: "Next.js", role: "Framework", iconSrc: "/icons/tech/nextjs.svg" },
      { name: "React", role: "Frontend", iconSrc: "/icons/tech/react.svg" },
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
    ],
  },
  {
    slug: "meridian-web-platform",
    title: "Product marketing platform",
    description: "High-speed web platform built for clarity",
    summary:
      "A modular product marketing website engineered for sub-second loads, structured technical SEO, and frictionless CMS publishing.",
    discipline: "website",
    categories: ["Website", "Marketing"],
    year: "2026",
    scope: "Website development",
    timeline: "4 weeks",
    serviceHref: "/services/web-development",
    serviceLabel: "Explore web development",
    imageSrc: "/images/web-dev-showcase.jpg",
    imageAlt: "Website development showcase preview",
    challenge:
      "Every minor copy change or landing page experiment required engineering time, while legacy bundles dragged down load speeds. The marketing team needed autonomy without sacrificing code quality.",
    approach: [
      {
        title: "Composable page sections",
        description:
          "Built a focused library of accessible React sections and design tokens so new pages stay consistent with zero layout drift.",
      },
      {
        title: "Lean asset and font pipeline",
        description:
          "Trimmed client-side JavaScript, shipped static routes wherever possible, and configured edge caching for crisp load performance.",
      },
      {
        title: "Search-ready foundations",
        description:
          "Added semantic landmarks, clean metadata templates, structured schema, and automatic sitemaps so every launch ships index-ready.",
      },
    ],
    deliverables: [
      "Modular marketing site built with Next.js",
      "Reusable design tokens and section library",
      "Metadata, sitemap, and OpenGraph setup",
      "Editor guide and full repository handover",
    ],
    techs: [
      { name: "Next.js", role: "Framework", iconSrc: "/icons/tech/nextjs.svg" },
      { name: "React", role: "Frontend", iconSrc: "/icons/tech/react.svg" },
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
      { name: "AWS", role: "Cloud & infra", iconSrc: "/icons/tech/aws.svg" },
    ],
  },
];

export const WORK_FAQS: FAQItem[] = [
  {
    question: "Are all of these client projects?",
    answer:
      "This page showcases a mix of studio builds and representative product concepts. Some client engagements remain under NDA, so we share relevant details privately during scoping calls when permitted.",
  },
  {
    question: "Can you share technical details or code samples?",
    answer:
      "Yes. Once we understand what you are building, we are happy to walk through our architecture patterns, testing habits, and component structure directly with your team.",
  },
  {
    question: "How closely do final builds match these timelines?",
    answer:
      "Timelines depend on scope, content readiness, and integration complexity. Before any work starts, we send a written proposal with clear milestones and realistic delivery windows.",
  },
  {
    question: "Do we get full ownership of the finished project?",
    answer:
      "Yes. Source code, design tokens, assets, and documentation transfer cleanly to you on completion with no vendor lock-in.",
  },
];

export function getWorkProjectBySlug(slug: string): WorkProject | undefined {
  return WORK_PROJECTS.find((project) => project.slug === slug);
}
