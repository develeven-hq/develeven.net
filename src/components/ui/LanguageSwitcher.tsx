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
  showLabelOnMobile?: boolean;
}

export default function LanguageSwitcher({
  className = "",
  direction = "down",
  showLabelOnMobile = false,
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

  return (
    <div ref={containerRef} className="relative inline-block text-left shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`h-10 px-3 sm:px-3.5 rounded-full bg-dv-control hover:bg-dv-control-hover text-dv-text flex items-center gap-2 text-xs sm:text-sm font-medium font-sans transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${className}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`${selectedLang} - Select language`}
      >
        <GlobeIcon size={16} className="text-dv-text shrink-0" />
        <span className={showLabelOnMobile ? "inline" : "hidden sm:inline"}>
          {selectedLang}
        </span>
        <ChevronDownIcon
          size={14}
          className={`text-dv-muted transition-transform duration-200 shrink-0 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className={`absolute right-0 ${menuPosition} w-40 py-1.5 bg-dv-band-card rounded-xl shadow-lg z-50 flex flex-col overflow-hidden`}
        >
          {LANGUAGES.map((lang) => {
            const isSelected = selectedLang === lang.label;
            return (
              <button
                key={lang.code}
                type="button"
                role="menuitem"
                onClick={() => selectLanguage(lang.label)}
                className={`px-3.5 py-2 text-xs sm:text-sm text-left font-sans transition-colors duration-200 cursor-pointer flex items-center justify-between focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dv-text ${
                  isSelected
                    ? "bg-dv-card text-dv-accent font-medium"
                    : "text-dv-lead hover:bg-dv-card hover:text-dv-text"
                }`}
              >
                <span>{lang.label}</span>
                {isSelected && (
                  <CheckIcon size={14} className="text-dv-accent shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
