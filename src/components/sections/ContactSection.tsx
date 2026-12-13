"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  BrandLogo,
  CheckIcon,
  CopyIcon,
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
  whatsappHref: "https://wa.me/8801700000000",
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
  const gradId = useId().replace(/:/g, "");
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
      className="relative w-full bg-dv-bg overflow-hidden scroll-mt-18"
    >
      <div className="relative w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-24 sm:py-28 lg:py-36 flex flex-col items-center justify-center text-center">
        {/* Outer-Margin Floating Abstract Geometric Shapes */}
        <div
          aria-hidden="true"
          className="hidden xl:block pointer-events-none select-none"
        >
          {/* Top-Left: Diagonal Rounded Capsule */}
          <div className="absolute top-20 left-10 xl:left-16 dv-float-slow">
            <svg
              width="84"
              height="84"
              viewBox="0 0 84 84"
              fill="none"
              className="drop-shadow-sm"
            >
              <defs>
                <linearGradient
                  id={`${gradId}-cobalt`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--dv-accent)" />
                  <stop offset="100%" stopColor="var(--dv-indigo-accent)" />
                </linearGradient>
              </defs>
              <rect
                x="14"
                y="28"
                width="56"
                height="28"
                rx="14"
                transform="rotate(-45 42 42)"
                fill={`url(#${gradId}-cobalt)`}
              />
            </svg>
          </div>

          {/* Mid-Left: Hollow Geometric Torus Ring */}
          <div
            className="absolute top-1/2 -translate-y-1/2 left-6 xl:left-12 dv-float-reverse"
            style={{ animationDelay: "0.8s" }}
          >
            <svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              fill="none"
              className="drop-shadow-sm"
            >
              <defs>
                <linearGradient
                  id={`${gradId}-amber`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--dv-amber-accent)" />
                  <stop offset="100%" stopColor="#fb923c" />
                </linearGradient>
              </defs>
              <circle
                cx="36"
                cy="36"
                r="24"
                stroke={`url(#${gradId}-amber)`}
                strokeWidth="12"
              />
            </svg>
          </div>

          {/* Bottom-Left: Rounded Quarter-Arch */}
          <div
            className="absolute bottom-16 left-20 xl:left-28 dv-float-slow"
            style={{ animationDelay: "1.6s" }}
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              className="drop-shadow-sm"
            >
              <defs>
                <linearGradient
                  id={`${gradId}-emerald`}
                  x1="0%"
                  y1="100%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="var(--dv-emerald-accent)" />
                  <stop offset="100%" stopColor="var(--dv-cyan-accent)" />
                </linearGradient>
              </defs>
              <path
                d="M20 60 A40 40 0 0 1 60 20"
                stroke={`url(#${gradId}-emerald)`}
                strokeWidth="20"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Top-Right: Rotated Rounded Squircle */}
          <div
            className="absolute top-22 right-14 xl:right-24 dv-float-reverse"
            style={{ animationDelay: "0.4s" }}
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              className="drop-shadow-sm"
            >
              <defs>
                <linearGradient
                  id={`${gradId}-violet`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--dv-violet-accent)" />
                  <stop offset="100%" stopColor="var(--dv-accent)" />
                </linearGradient>
              </defs>
              <rect
                x="16"
                y="16"
                width="48"
                height="48"
                rx="16"
                transform="rotate(18 40 40)"
                fill={`url(#${gradId}-violet)`}
              />
            </svg>
          </div>

          {/* Mid-Right: Minimal Obsidian Semi-Circle & Sphere */}
          <div
            className="absolute top-1/2 -translate-y-1/2 right-6 xl:right-12 dv-float-slow"
            style={{ animationDelay: "1.2s" }}
          >
            <svg
              width="76"
              height="76"
              viewBox="0 0 76 76"
              fill="none"
              className="drop-shadow-sm"
            >
              <path
                d="M14 52 A24 24 0 0 1 62 52 Z"
                fill="var(--dv-text)"
              />
              <circle
                cx="52"
                cy="22"
                r="8"
                fill="var(--dv-surface-border)"
              />
            </svg>
          </div>

          {/* Bottom-Right: Overlapping Pill & Sphere */}
          <div
            className="absolute bottom-16 right-16 xl:right-28 dv-float-reverse"
            style={{ animationDelay: "2s" }}
          >
            <svg
              width="88"
              height="72"
              viewBox="0 0 88 72"
              fill="none"
              className="drop-shadow-sm"
            >
              <defs>
                <linearGradient
                  id={`${gradId}-cyan`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--dv-cyan-accent)" />
                  <stop offset="100%" stopColor="var(--dv-accent)" />
                </linearGradient>
              </defs>
              <rect
                x="10"
                y="24"
                width="46"
                height="24"
                rx="12"
                fill={`url(#${gradId}-cyan)`}
              />
              <circle
                cx="62"
                cy="36"
                r="16"
                fill="var(--dv-accent)"
                fillOpacity="0.88"
              />
            </svg>
          </div>
        </div>

        {/* Centered Vertical Stack */}
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center gap-6">
          <div className="size-16 rounded-2xl bg-dv-bg border border-dv-border shadow-sm flex items-center justify-center">
            <BrandLogo size={28} />
          </div>

          <h2 className="text-dv-text text-4xl sm:text-5xl lg:text-6xl font-normal font-sans tracking-tight leading-[1.06] text-center">
            {headline}
          </h2>

          <p className="max-w-lg text-dv-muted text-base sm:text-lg font-normal font-sans leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={CONTACT_INFO.emailInquiryHref}
              className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-dv-btn-primary-bg text-dv-btn-primary-text hover:bg-dv-btn-primary-hover transition-colors duration-200 group inline-flex items-center justify-center gap-2.5 font-sans text-sm sm:text-base font-medium cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
            >
              <span>{buttonText}</span>
              <ArrowUpRight
                size={18}
                className="text-dv-btn-primary-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
              />
            </a>

            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-dv-control hover:bg-dv-control-hover text-dv-text transition-colors duration-200 inline-flex items-center justify-center gap-2.5 font-sans text-sm sm:text-base font-medium cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
            >
              <WhatsAppIcon size={18} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-2 inline-flex items-center gap-2 text-sm font-sans text-dv-muted">
            <a
              id={emailId}
              href={CONTACT_INFO.emailInquiryHref}
              className="font-medium text-dv-lead hover:text-dv-text hover:underline underline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-sm"
            >
              {CONTACT_INFO.email}
            </a>

            <div className="relative inline-flex items-center">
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
                className="size-8 rounded-full bg-dv-control hover:bg-dv-control-hover text-dv-lead hover:text-dv-text transition-colors duration-200 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
              >
                {copyState === "copied" ? (
                  <CheckIcon size={14} />
                ) : (
                  <CopyIcon size={14} />
                )}
              </button>
              <span
                role="status"
                className={`pointer-events-none absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-dv-btn-primary-bg text-dv-btn-primary-text text-xs font-medium font-sans whitespace-nowrap transition-opacity duration-200 ${
                  statusMessage ? "opacity-100" : "opacity-0"
                }`}
              >
                {statusMessage}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
