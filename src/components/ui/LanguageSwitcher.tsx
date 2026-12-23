"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { GlobeIcon, ChevronDownIcon, CheckIcon } from "@/components/ui/Icons";

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "bn", label: "বাংলা" },
  { code: "ar", label: "العربية" },
  { code: "ur", label: "اردو" },
  { code: "ja", label: "日本語" },
];

const LANG_STORAGE_KEY = "develeven_lang";
const LANG_CHANGE_EVENT = "develeven_lang_change";

function subscribeLanguage(onStoreChange: () => void) {
  window.addEventListener(LANG_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(LANG_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getLanguageSnapshot(): string {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && LANGUAGES.some((l) => l.label === stored)) {
      return stored;
    }
  } catch {
    // Ignore in restricted environments
  }
  return "English";
}

function getServerLanguageSnapshot(): string {
  return "English";
}

interface LanguageSwitcherProps {
  className?: string;
  direction?: "down" | "up";
  tone?: "default" | "inverse";
  size?: "sm" | "md";
}

export default function LanguageSwitcher({
  className = "",
  direction = "down",
  tone = "default",
  size = "md",
}: LanguageSwitcherProps) {
  const selectedLang = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selectLanguage = (langLabel: string) => {
    setIsOpen(false);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, langLabel);
    } catch {
      // Ignore
    }
    window.dispatchEvent(
      new CustomEvent(LANG_CHANGE_EVENT, { detail: langLabel })
    );
  };

  const menuPosition =
    direction === "up" ? "bottom-full mb-2" : "top-full mt-2";
  const isInverse = tone === "inverse";
  const selectedCode =
    LANGUAGES.find((l) => l.label === selectedLang)?.code ?? "en";

  const isSmall = size === "sm";

  return (
    <div ref={containerRef} className="relative inline-block text-left shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`${
          isSmall ? "h-9 gap-1.5" : "h-10 gap-2"
        } px-4 py-2 rounded-full inline-flex items-center justify-center text-sm font-medium leading-none font-sans transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isInverse
            ? "bg-dv-featured-surface hover:bg-dv-featured-line text-dv-featured-text focus-visible:outline-dv-featured-text"
            : "bg-dv-control hover:bg-dv-control-hover text-dv-text focus-visible:outline-dv-text"
        } ${className}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`${selectedLang} - Select language`}
      >
        <GlobeIcon
          size={isSmall ? 15 : 16}
          className={`shrink-0 ${
            isInverse ? "text-dv-featured-text" : "text-dv-text"
          }`}
        />
        <span>{selectedCode}</span>
        <ChevronDownIcon
          size={14}
          className={`transition-transform duration-200 shrink-0 ${
            isInverse ? "text-dv-featured-ink" : "text-dv-muted"
          } ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className={`absolute right-0 ${menuPosition} w-44 p-1.5 rounded-2xl shadow-lg z-50 flex flex-col gap-0.5 ${
            isInverse
              ? "bg-dv-featured-surface border border-dv-featured-line"
              : "bg-dv-band-card border border-dv-border"
          }`}
        >
          {LANGUAGES.map((lang) => {
            const isSelected = selectedLang === lang.label;
            const itemClasses = isInverse
              ? isSelected
                ? "bg-dv-featured-bg text-dv-featured-text"
                : "text-dv-featured-ink hover:bg-dv-featured-bg hover:text-dv-featured-text"
              : isSelected
              ? "bg-dv-control text-dv-text"
              : "text-dv-lead hover:bg-dv-control hover:text-dv-text";
            const focusOutline = isInverse
              ? "focus-visible:outline-dv-featured-text"
              : "focus-visible:outline-dv-text";

            return (
              <button
                key={lang.code}
                type="button"
                role="menuitem"
                onClick={() => selectLanguage(lang.label)}
                className={`px-3 py-2 rounded-lg text-sm font-medium text-left font-sans transition-colors duration-200 cursor-pointer flex items-center justify-between focus-visible:outline-2 focus-visible:-outline-offset-2 ${focusOutline} ${itemClasses}`}
              >
                <span>{lang.label}</span>
                {isSelected && (
                  <CheckIcon
                    size={14}
                    className={`shrink-0 ${
                      isInverse ? "text-dv-featured-text" : "text-dv-text"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
