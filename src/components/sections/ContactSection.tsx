"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";

/**
 * Centralized studio contact details.
 * Replace the dummy WhatsApp Business values below when the live number is ready.
 */
const CONTACT_INFO = {
  email: "contact@develeven.net",
  emailHref: "mailto:contact@develeven.net",
  emailInquiryHref:
    "mailto:contact@develeven.net?subject=Project%20inquiry%20-%20DevEleven",
  // Dummy WhatsApp Business placeholder - replace with the real number and wa.me link
  whatsappDisplay: "+880 1700-000000",
  whatsappHref: "https://wa.me/8801700000000",
  location: "RP, BD",
  locationNote: "Working with teams worldwide",
};

export interface ContactSectionProps {
  headline: React.ReactNode;
  description?: string;
  buttonText?: string;
}

type CopyState = "idle" | "copied" | "failed";

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement("textarea"), {
    value: text,
  });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export default function ContactSection({
  headline,
  description = "Tell us what you are building. You will speak directly with our engineers, and we reply within one business day.",
  buttonText = "Email us",
}: ContactSectionProps) {
  const emailId = useId();
  const copyBtnRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastMessageRef = useRef("");

  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const report = (ok: boolean) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      let message = ok ? "Copied" : "Copy failed";
      if (message === lastMessageRef.current) {
        message += "\u00A0";
      }
      lastMessageRef.current = message;

      setCopyState(ok ? "copied" : "failed");
      setStatusMessage("");

      rafRef.current = requestAnimationFrame(() => {
        setStatusMessage(message);
      });

      timerRef.current = setTimeout(() => {
        setCopyState("idle");
        setStatusMessage("");
      }, 2000);
    };

    const copyTarget = async (target: HTMLElement) => {
      const text =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement
          ? target.value
          : target.innerText.trim();
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        report(true);
      } catch {
        try {
          if (legacyCopy(text)) {
            report(true);
          } else {
            report(false);
          }
        } catch {
          report(false);
        }
      }
    };

    if ("CommandEvent" in window) {
      const onCommand = (event: Event) => {
        const commandEvent = event as Event & {
          command?: string;
          source?: EventTarget | null;
        };
        if (
          commandEvent.command === "--copy" &&
          commandEvent.source === copyBtnRef.current &&
          commandEvent.target instanceof HTMLElement
        ) {
          void copyTarget(commandEvent.target);
        }
      };

      document.addEventListener("command", onCommand, true);
      return () => {
        document.removeEventListener("command", onCommand, true);
        if (timerRef.current) clearTimeout(timerRef.current);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const targetEl = event.target;
      if (!(targetEl instanceof Element)) return;
      const button = targetEl.closest('button[command="--copy"]');
      if (!button || button !== copyBtnRef.current) return;
      const targetId = button.getAttribute("commandfor");
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        void copyTarget(target);
      }
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="contact"
      className="w-full bg-dv-bg px-1.5 sm:px-2 py-6 sm:py-8 lg:py-10"
    >
      <div className="w-full bg-dv-cta-bg text-dv-cta-text rounded-2xl sm:rounded-3xl">
        <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-28">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start lg:items-center">
            {/* Left Column: Statement, Narrative & Direct Email Action */}
            <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-start gap-6 sm:gap-8">
              <h2 className="max-w-2xl text-dv-cta-text text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal font-sans tracking-tight leading-tight lg:leading-[1.04] text-left">
                {headline}
              </h2>
              <p className="max-w-lg text-dv-featured-ink text-base sm:text-lg font-normal font-sans leading-relaxed">
                {description}
              </p>
              <a
                href={CONTACT_INFO.emailInquiryHref}
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-dv-cta-btn-bg text-dv-cta-btn-text hover:bg-dv-cta-btn-hover transition-colors duration-200 group inline-flex items-center justify-center gap-2.5 font-sans text-sm sm:text-base font-medium cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-cta-text"
              >
                <span>{buttonText}</span>
                <ArrowUpRight
                  size={18}
                  className="text-dv-cta-btn-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                />
              </a>
            </div>

            {/* Right Column: Direct Contact Channels */}
            <div className="lg:col-span-6 xl:col-span-5 w-full">
              <address className="not-italic w-full flex flex-col">
                {/* Email */}
                <div className="py-6 first:pt-0 border-b border-dv-featured-line flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="size-10 rounded-lg bg-dv-featured-surface text-dv-cta-text flex items-center justify-center shrink-0 mt-0.5">
                      <MailIcon size={20} />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-dv-featured-ink text-sm font-normal font-sans">
                        Email
                      </span>
                      <a
                        id={emailId}
                        href={CONTACT_INFO.emailHref}
                        className="text-dv-cta-text text-lg sm:text-xl font-medium font-sans leading-snug tracking-normal hover:underline underline-offset-4 break-all transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-cta-text rounded-sm"
                      >
                        {CONTACT_INFO.email}
                      </a>
                      <span className="text-dv-featured-ink text-xs sm:text-sm font-normal font-sans">
                        For project inquiries and briefs
                      </span>
                    </div>
                  </div>

                  <div className="relative flex items-center shrink-0 self-center">
                    <button
                      ref={copyBtnRef}
                      type="button"
                      {...({
                        command: "--copy",
                        commandfor: emailId,
                      } as Record<string, string>)}
                      data-copied={copyState === "copied" ? "" : undefined}
                      data-failed={copyState === "failed" ? "" : undefined}
                      aria-label="Copy email address"
                      className="min-w-10 min-h-10 rounded-full bg-dv-featured-surface hover:bg-dv-featured-line text-dv-cta-text transition-colors duration-200 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-cta-text"
                    >
                      {copyState === "copied" ? (
                        <CheckIcon size={16} />
                      ) : (
                        <CopyIcon size={16} />
                      )}
                    </button>
                    <span
                      role="status"
                      className={`pointer-events-none absolute -top-9 right-0 px-2.5 py-1 rounded-full bg-dv-cta-btn-bg text-dv-cta-btn-text text-xs font-medium font-sans whitespace-nowrap transition-opacity duration-200 ${
                        statusMessage ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {statusMessage}
                    </span>
                  </div>
                </div>

                {/* WhatsApp Business */}
                <div className="py-6 border-b border-dv-featured-line">
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dv-cta-text rounded-lg"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="size-10 rounded-lg bg-dv-featured-surface group-hover:bg-dv-featured-line text-dv-cta-text flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200">
                        <WhatsAppIcon size={19} />
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="text-dv-featured-ink text-sm font-normal font-sans">
                          WhatsApp Business
                        </span>
                        <span className="text-dv-cta-text text-lg sm:text-xl font-medium font-sans leading-snug tracking-normal group-hover:underline underline-offset-4">
                          {CONTACT_INFO.whatsappDisplay}
                        </span>
                        <span className="text-dv-featured-ink text-xs sm:text-sm font-normal font-sans">
                          Direct chat for quick questions
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="min-w-10 min-h-10 rounded-full bg-dv-featured-surface group-hover:bg-dv-featured-line text-dv-cta-text transition-colors duration-200 inline-flex items-center justify-center shrink-0 self-center"
                    >
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </span>
                  </a>
                </div>

                {/* Location */}
                <div className="py-6 last:pb-0 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="size-10 rounded-lg bg-dv-featured-surface text-dv-cta-text flex items-center justify-center shrink-0 mt-0.5">
                      <MapPinIcon size={20} />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-dv-featured-ink text-sm font-normal font-sans">
                        Location
                      </span>
                      <span className="text-dv-cta-text text-lg sm:text-xl font-medium font-sans leading-snug tracking-normal">
                        {CONTACT_INFO.location}
                      </span>
                      <span className="text-dv-featured-ink text-xs sm:text-sm font-normal font-sans">
                        {CONTACT_INFO.locationNote}
                      </span>
                    </div>
                  </div>
                </div>
              </address>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
