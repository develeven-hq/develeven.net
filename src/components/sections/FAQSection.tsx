"use client";

import React, { useId, useState } from "react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export interface FAQItem {
  question: string;
  answer: string;
}

export const homeFaqs: FAQItem[] = [
  {
    question: "What do you need to get started?",
    answer:
      "You don’t need a perfect brief. Bring your idea, the problem you want to solve, and any goals or constraints you already know. We’ll help define the scope, explore the options, and agree on a practical next step.",
  },
  {
    question: "Can you work with our existing website or codebase?",
    answer:
      "Yes. We regularly inherit and improve existing projects. A technical review helps us understand the current state so we can give you an honest assessment and a clear path forward.",
  },
  {
    question: "How do you estimate cost and timelines?",
    answer:
      "We base estimates on scope, complexity, and your delivery constraints. After an initial conversation we’ll give you a clear proposal with milestones, deliverables, and transparent pricing.",
  },
  {
    question: "Will we own the code and source files?",
    answer:
      "Yes. Full ownership of all code, assets, and documentation is transferred to you on completion. No lock-in, no hidden licensing.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We offer ongoing maintenance plans for security updates, performance, and continuous improvement. Or we hand over cleanly - your choice. Either way, you leave with clear documentation.",
  },
];

export interface FAQSectionProps {
  id?: string;
  heading?: string;
  faqs?: FAQItem[];
  description?: string;
  bgVariant?: "bg" | "card" | "band";
}

export default function FAQSection({
  id = "faq",
  heading = "FAQ",
  faqs = homeFaqs,
  description = "We are an engineer-led studio with zero sales pressure. If your question is not covered here, reach out directly.",
  bgVariant = "bg",
}: FAQSectionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const headingId = `${id}-heading`;
  const isBandVariant = bgVariant === "band";
  const sectionBg = isBandVariant ? "bg-dv-band" : "bg-dv-bg";
  const hairlineColor = isBandVariant
    ? "border-dv-surface-border"
    : "border-dv-border";
  const rowDivider = `border-b ${hairlineColor}`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`w-full ${sectionBg}`}
    >
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-28">
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center gap-12 lg:gap-14">
          {/* Centered Header: Title & Short Description */}
          <Reveal y={14} className="flex flex-col items-center gap-3 text-center">
            <h2
              id={headingId}
              className="text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-center"
            >
              {heading}
            </h2>
            <p className="max-w-xl mx-auto text-dv-muted text-sm sm:text-base font-normal font-sans leading-relaxed text-center">
              {description}
            </p>
          </Reveal>

          {/* Centered Hairline Accordion */}
          <Reveal
            y={16}
            delay={0.08}
            className={`w-full flex flex-col border-t ${hairlineColor}`}
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const buttonId = `${baseId}-q-${index}`;
              const panelId = `${baseId}-a-${index}`;

              return (
                <div key={faq.question} className={rowDivider}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleIndex(index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md"
                    >
                      <span className="text-dv-text text-base sm:text-lg font-medium font-sans leading-snug tracking-normal">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`relative size-5 flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? "text-dv-text"
                            : "text-dv-muted group-hover:text-dv-text"
                        }`}
                      >
                        <span className="absolute w-4 h-0.5 bg-current rounded-full" />
                        <span
                          className="dv-faq-icon-bar absolute w-4 h-0.5 bg-current rounded-full"
                          data-open={isOpen ? "true" : "false"}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    data-open={isOpen ? "true" : "false"}
                    className="dv-faq-panel"
                  >
                    <div className="dv-faq-panel-inner">
                      <div className="pb-6 sm:pb-7 pr-10 sm:pr-12">
                        <p className="max-w-2xl text-dv-muted text-sm sm:text-base font-normal font-sans leading-relaxed tracking-normal">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
