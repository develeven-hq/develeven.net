import React from "react";
import Link from "next/link";
import CopyableEmail from "@/components/ui/CopyableEmail";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import type { LegalDocument } from "@/components/sections/legal/legalData";

export interface LegalDocumentLayoutProps {
  document: LegalDocument;
  siblingLink: {
    label: string;
    href: string;
  };
}

export default function LegalDocumentLayout({
  document,
  siblingLink,
}: LegalDocumentLayoutProps) {
  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      {/* Main Legal Document Section */}
      <section className="w-full bg-dv-bg">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 flex flex-col gap-12 lg:gap-16">
          {/* Split Editorial Header */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <Reveal
              trigger="mount"
              y={12}
              duration={0.45}
              className="lg:col-span-7"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans leading-[1.03] tracking-tight text-dv-text text-left">
                {document.title}
              </h1>
            </Reveal>

            <Reveal
              trigger="mount"
              y={14}
              delay={0.08}
              duration={0.48}
              className="lg:col-span-5 flex flex-col items-start gap-4 lg:pb-1"
            >
              <p className="text-base sm:text-lg text-dv-lead font-normal font-sans leading-relaxed max-w-lg">
                {document.summary}
              </p>
              <span className="text-sm font-medium font-sans text-dv-muted">
                Last updated: {document.lastUpdated}
              </span>
            </Reveal>
          </div>

          {/* Sticky Table of Contents + Hairline-Divided Sections */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <Reveal
                trigger="mount"
                y={16}
                delay={0.14}
                duration={0.5}
                className="rounded-2xl bg-dv-card border border-dv-border p-5 sm:p-6 flex flex-col gap-4"
              >
                <span className="text-sm font-medium font-sans text-dv-text">
                  On this page
                </span>

                <nav aria-label="Table of contents">
                  <ul className="flex flex-col gap-2.5">
                    {document.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-baseline gap-2.5 text-sm font-medium font-sans text-dv-lead hover:text-dv-text transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-sm"
                        >
                          <span className="text-xs font-medium font-sans text-dv-muted shrink-0">
                            {section.number}
                          </span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="pt-4 border-t border-dv-border">
                  <Link
                    href={siblingLink.href}
                    className="group inline-flex items-center justify-between w-full text-sm font-medium font-sans text-dv-text hover:text-dv-lead transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-sm"
                  >
                    <span>{siblingLink.label}</span>
                    <ChevronRightIcon
                      size={14}
                      className="text-dv-muted group-hover:text-dv-text transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none shrink-0"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8 w-full border-t border-dv-border">
              {document.sections.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="py-8 sm:py-10 border-b border-dv-border scroll-mt-24 flex flex-col gap-4"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-medium font-sans text-dv-muted shrink-0">
                      {section.number}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-medium font-sans text-dv-text tracking-tight leading-snug">
                      {section.title}
                    </h2>
                  </div>

                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed max-w-2xl"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="flex flex-col gap-2.5 max-w-2xl pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-dv-muted mt-2.5 shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Single Tinted Closing Inquiry Band */}
      <section className="w-full bg-dv-band">
        <div className="w-full max-w-3xl mx-auto px-6 sm:px-8 lg:px-16 py-16 lg:py-20 flex flex-col items-center text-center gap-4">
          <h2 className="text-2xl sm:text-3xl font-normal font-sans tracking-tight text-dv-text">
            Questions about this document?
          </h2>
          <p className="max-w-lg text-sm sm:text-base font-normal font-sans text-dv-muted leading-relaxed">
            If anything here is unclear or you need a mutual NDA before sharing
            project details, reach out directly.
          </p>
          <div className="pt-1">
            <CopyableEmail tone="default" />
          </div>
        </div>
      </section>
    </div>
  );
}
