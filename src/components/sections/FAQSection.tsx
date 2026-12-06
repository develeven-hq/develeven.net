"use client";

import React, { useId, useState } from "react";
import Button from "@/components/ui/Button";
import { PlusIcon } from "@/components/ui/Icons";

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
  buttonText?: string;
  buttonHref?: string;
  bgVariant?: "bg" | "card" | "band";
}

export default function FAQSection({
  id = "faq",
  heading = "Common questions about working with us",
  faqs = homeFaqs,
  description = "We are an engineer-led studio with zero sales pressure. If your question is not covered here, reach out directly.",
  buttonText = "Ask a question",
  buttonHref = "/#contact",
  bgVariant = "bg",
}: FAQSectionProps) {
  const baseId = useId();
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set([0])
  );

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const headingId = `${id}-heading`;
  const isBandVariant = bgVariant === "band";
  const sectionBg = isBandVariant ? "bg-dv-band" : "bg-dv-bg";
  const dividerBorder = isBandVariant
    ? "border-dv-surface-border"
    : "border-dv-border";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`w-full ${sectionBg}`}
    >
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-28">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Heading, Studio Note & Quiet Link */}
          <div className="lg:col-span-5 flex flex-col items-start gap-5 sm:gap-6 lg:sticky lg:top-28">
            <h2
              id={headingId}
              className="max-w-md text-dv-text text-3xl sm:text-4xl lg:text-5xl font-normal font-sans tracking-tight leading-tight text-left"
            >
              {heading}
            </h2>
            <p className="max-w-md text-dv-muted text-base sm:text-lg font-normal font-sans leading-relaxed">
              {description}
            </p>
            <div className="pt-1">
              <Button href={buttonHref} variant="primary">
                {buttonText}
              </Button>
            </div>
          </div>

          {/* Right Column: Hairline-Divided Smooth Accordion */}
          <div className="lg:col-span-7 w-full">
            <div className={`w-full border-t ${dividerBorder}`}>
              {faqs.map((faq, index) => {
                const isOpen = openIndices.has(index);
                const buttonId = `${baseId}-q-${index}`;
                const panelId = `${baseId}-a-${index}`;

                return (
                  <div
                    key={faq.question}
                    className={`border-b ${dividerBorder}`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => toggleIndex(index)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="group w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dv-text rounded-sm"
                      >
                        <span className="text-dv-text text-base sm:text-lg lg:text-xl font-medium font-sans leading-snug tracking-normal">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="size-6 flex items-center justify-center shrink-0 text-dv-muted group-hover:text-dv-text transition-colors duration-200"
                        >
                          <span
                            className="dv-faq-icon inline-flex items-center justify-center"
                            data-open={isOpen ? "true" : "false"}
                          >
                            <PlusIcon size={18} color="currentColor" />
                          </span>
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      data-open={isOpen ? "true" : "false"}
                      className="dv-faq-panel"
                    >
                      <div className="dv-faq-panel-inner">
                        <div className="pb-6 sm:pb-7 pr-8 sm:pr-12">
                          <p className="max-w-2xl text-dv-muted text-sm sm:text-base font-normal font-sans leading-relaxed tracking-normal">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
