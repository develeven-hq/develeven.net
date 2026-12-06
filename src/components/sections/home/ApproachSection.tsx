import React from "react";
import Image from "next/image";

function InspectDiagram() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className="size-44 sm:size-48 text-dv-text"
    >
      {/* Drafting construction axes */}
      <g
        stroke="var(--color-dv-muted)"
        strokeWidth="1"
        strokeDasharray="2 3.5"
      >
        <line x1="87" y1="22" x2="87" y2="174" />
        <line x1="22" y1="98" x2="166" y2="98" />
      </g>

      {/* Code & test review sheet */}
      <g stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round">
        <rect
          x="36"
          y="34"
          width="102"
          height="128"
          rx="6"
          fill="var(--color-dv-card)"
        />
        <line x1="36" y1="50" x2="138" y2="50" />
        <circle cx="46" cy="42" r="1.5" />
        <circle cx="53" cy="42" r="1.5" />
        <line x1="48" y1="64" x2="88" y2="64" strokeLinecap="round" />
        <line x1="56" y1="76" x2="114" y2="76" strokeLinecap="round" />
        <line x1="56" y1="88" x2="98" y2="88" strokeLinecap="round" />
        <line x1="48" y1="100" x2="94" y2="100" strokeLinecap="round" />
        <line x1="56" y1="112" x2="96" y2="112" strokeLinecap="round" />

        {/* Verified test check rows */}
        <path
          d="M48 130 L51 133 L57 127"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="64" y1="130" x2="94" y2="130" strokeLinecap="round" />
        <path
          d="M48 144 L51 147 L57 141"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="64" y1="144" x2="96" y2="144" strokeLinecap="round" />
      </g>

      {/* Inspection magnifying loupe */}
      <g stroke="currentColor" strokeWidth="1.15">
        <line
          x1="152"
          y1="138"
          x2="170"
          y2="156"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="132"
          cy="118"
          r="28"
          fill="var(--color-dv-card)"
        />
        <circle
          cx="132"
          cy="118"
          r="20"
          stroke="var(--color-dv-muted)"
          strokeWidth="1"
          strokeDasharray="2 3.5"
        />
        <path
          d="M122 118 L129 125 L143 111"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function ResilienceDiagram() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className="size-44 sm:size-48 text-dv-text"
    >
      {/* Outer protective halo and symmetry axes */}
      <g
        stroke="var(--color-dv-muted)"
        strokeWidth="1"
        strokeDasharray="2 3.5"
      >
        <circle cx="100" cy="100" r="72" />
        <line x1="100" y1="18" x2="100" y2="182" />
        <line x1="22" y1="100" x2="178" y2="100" />
      </g>

      {/* Double-walled architectural shield */}
      <g stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round">
        <path
          d="M100 34 L152 54 V98 C152 134 128 156 100 168 C72 156 48 134 48 98 V54 L100 34 Z"
          fill="var(--color-dv-card)"
        />
        <path
          d="M100 46 L141 62 V98 C141 127 122 146 100 156 C78 146 59 127 59 98 V62 L100 46 Z"
          stroke="var(--color-dv-muted)"
          strokeWidth="1"
          strokeDasharray="2 3.5"
        />
        <path
          d="M84 100 L95 111 L118 88"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Vertical anchor nodes */}
      <g fill="currentColor">
        <circle cx="100" cy="34" r="2" />
        <circle cx="100" cy="168" r="2" />
      </g>
    </svg>
  );
}

function FoundationDiagram() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className="size-44 sm:size-48 text-dv-text"
    >
      {/* Dotted milestone grid & forward continuation */}
      <g
        stroke="var(--color-dv-muted)"
        strokeWidth="1"
        strokeDasharray="2 3.5"
      >
        <line x1="24" y1="62" x2="176" y2="62" />
        <line x1="24" y1="100" x2="176" y2="100" />
        <line x1="24" y1="138" x2="176" y2="138" />
        <line x1="36" y1="36" x2="36" y2="164" />
        <line x1="100" y1="36" x2="100" y2="164" />
        <line x1="138" y1="36" x2="138" y2="164" />
      </g>

      {/* Mainline trunk, merge branch & forward chapter branch */}
      <g
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="26" y1="100" x2="174" y2="100" />
        <path d="M167 94 L174 100 L167 106" />
        <path d="M62 100 C72 100 72 62 84 62 H116 C128 62 128 100 138 100" />
        <path d="M62 100 C72 100 72 138 84 138 H144" />
      </g>

      {/* Dotted continuation beyond next chapter */}
      <line
        x1="144"
        y1="138"
        x2="172"
        y2="138"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeDasharray="2 3.5"
        strokeLinecap="round"
      />

      {/* Milestone nodes */}
      <g stroke="currentColor" strokeWidth="1.15" fill="var(--color-dv-card)">
        <circle cx="36" cy="100" r="5" />
        <circle cx="62" cy="100" r="4.5" />
        <circle cx="100" cy="62" r="4.5" />
        <circle cx="100" cy="100" r="4.5" />
        <circle cx="100" cy="138" r="4.5" />
        <circle cx="138" cy="100" r="6" />
        <circle cx="144" cy="138" r="4.5" />
      </g>

      <circle cx="36" cy="100" r="2" fill="currentColor" />
      <circle cx="138" cy="100" r="2.5" fill="currentColor" />
    </svg>
  );
}

const PRINCIPLES = [
  {
    title: "Quality you can inspect",
    description:
      "Readable code, meaningful tests, and thoughtful reviews. No black boxes. No shortcuts you inherit later.",
    diagram: <InspectDiagram />,
  },
  {
    title: "Resilience by design",
    description:
      "Security, accessibility, and performance considered from day one - not added at the finish line.",
    diagram: <ResilienceDiagram />,
  },
  {
    title: "Built for the next chapter",
    description:
      "Practical architecture, clear documentation, and a codebase your team can confidently take forward.",
    diagram: <FoundationDiagram />,
  },
];

const TECH_STACK = [
  { name: "React", role: "Frontend", iconSrc: "/icons/tech/react.svg" },
  { name: "TypeScript", role: "Type safety", iconSrc: "/icons/tech/typescript.svg" },
  { name: "Node.js", role: "Runtime", iconSrc: "/icons/tech/nodejs.svg" },
  { name: "Python", role: "AI & tooling", iconSrc: "/icons/tech/python.svg" },
  { name: "Unity", role: "Game engine", iconSrc: "/icons/tech/unity.svg" },
  { name: "AWS", role: "Cloud & infra", iconSrc: "/icons/tech/aws.svg" },
];

export default function ApproachSection() {
  return (
    <section id="approach" className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24 flex flex-col items-center gap-16 lg:gap-20 overflow-hidden">
        {/* Centered Heading */}
        <h2 className="max-w-3xl text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-center">
          The standards we follow to build reliable software
        </h2>

        {/* Two Rows Layout */}
        <div className="w-full flex flex-col gap-4">
          {/* Row 1: Three Principles Cards with Wireframe Diagrams */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {PRINCIPLES.map((p) => (
              <article
                key={p.title}
                className="w-full min-h-96 sm:min-h-104 lg:min-h-112 p-6 sm:p-7 lg:p-8 bg-dv-card rounded-2xl flex flex-col justify-between gap-6"
              >
                {/* Top: Geometric Wireframe Illustration */}
                <div className="w-full flex-1 flex items-center justify-center py-6 sm:py-8">
                  {p.diagram}
                </div>

                {/* Bottom: Title & Description */}
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-dv-text text-lg sm:text-xl font-medium font-sans tracking-tight leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-dv-muted text-sm sm:text-base font-normal font-sans leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Row 2: Six Technology Cards in One Responsive Row */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TECH_STACK.map((tech) => (
              <article
                key={tech.name}
                className="w-full min-h-36 sm:min-h-40 p-5 sm:p-6 bg-dv-card rounded-2xl flex flex-col justify-between group"
              >
                {/* Top: Tech Icon */}
                <div className="flex items-center justify-start">
                  <Image
                    src={tech.iconSrc}
                    alt={tech.name}
                    width={40}
                    height={40}
                    unoptimized
                    className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
                  />
                </div>

                {/* Bottom: Role & Name */}
                <div className="flex flex-col gap-1">
                  <span className="text-dv-muted text-xs sm:text-sm font-normal font-sans">
                    {tech.role}
                  </span>
                  <span className="text-dv-text text-base font-medium font-sans tracking-normal">
                    {tech.name}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
