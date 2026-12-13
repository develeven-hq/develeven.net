"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";

export interface CopyableEmailProps {
  email?: string;
  href?: string;
  tone?: "default" | "inverse";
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

export default function CopyableEmail({
  email = "contact@develeven.net",
  href = "mailto:contact@develeven.net?subject=Project%20inquiry%20-%20DevEleven",
  tone = "inverse",
}: CopyableEmailProps) {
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

  const isInverse = tone === "inverse";

  return (
    <div className="inline-flex items-center gap-2 text-sm sm:text-base font-sans">
      <a
        id={emailId}
        href={href}
        className={`font-medium hover:underline underline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm ${
          isInverse
            ? "text-dv-featured-text hover:text-dv-featured-ink focus-visible:outline-dv-featured-text"
            : "text-dv-lead hover:text-dv-text focus-visible:outline-dv-text"
        }`}
      >
        {email}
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
          className={`size-8 rounded-full transition-colors duration-200 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
            isInverse
              ? "bg-dv-featured-surface hover:bg-dv-featured-line text-dv-featured-ink hover:text-dv-featured-text focus-visible:outline-dv-featured-text"
              : "bg-dv-control hover:bg-dv-control-hover text-dv-lead hover:text-dv-text focus-visible:outline-dv-text"
          }`}
        >
          {copyState === "copied" ? (
            <CheckIcon size={14} />
          ) : (
            <CopyIcon size={14} />
          )}
        </button>

        <span
          role="status"
          className={`pointer-events-none absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-xs font-medium font-sans whitespace-nowrap transition-opacity duration-200 ${
            isInverse
              ? "bg-dv-featured-text text-dv-featured-bg"
              : "bg-dv-btn-primary-bg text-dv-btn-primary-text"
          } ${statusMessage ? "opacity-100" : "opacity-0"}`}
        >
          {statusMessage}
        </span>
      </div>
    </div>
  );
}
