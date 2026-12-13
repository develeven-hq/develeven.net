"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";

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
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const headingId = `${id}-heading`;
  const isBandVariant = bgVariant === "band";
  const sectionBg = isBandVariant ? "bg-dv-band" : "bg-dv-bg";
  const rowDivider = isBandVariant
    ? "border-b border-dv-surface-border"
    : "border-b border-dv-border";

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
              <Link
                href={buttonHref}
                className="group inline-flex items-center gap-2 text-sm sm:text-base font-medium font-sans text-dv-text hover:text-dv-muted transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md"
              >
                <span>{buttonText}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Borderless Hairline Accordion */}
          <div className="lg:col-span-7 w-full flex flex-col">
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
                      className={`group w-full ${
                        index === 0 ? "pt-0 lg:pt-1 pb-5 sm:pb-6" : "py-5 sm:py-6"
                      } flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-md`}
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
          </div>
        </div>
      </div>
    </section>
  );
}
