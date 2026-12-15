"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";

interface RotatingHeroPhraseProps {
  phrases: readonly string[];
  intervalMs?: number;
  className?: string;
}

interface TokenizedChar {
  char: string;
  index: number;
}

interface TokenizedWord {
  chars: TokenizedChar[];
}

function tokenizePhrase(phrase: string): TokenizedWord[] {
  const rawWords = phrase.split(" ");
  let charIndex = 0;

  return rawWords.map((word, wordIdx) => {
    if (wordIdx > 0) {
      // Advance index across word spaces so the blur wave paces evenly.
      charIndex += 1;
    }

    const chars = Array.from(word).map((char) => {
      const token: TokenizedChar = { char, index: charIndex };
      charIndex += 1;
      return token;
    });

    return { chars };
  });
}

const phraseVariants: Variants = {
  hidden: {},
  visible: {},
  exit: {},
};

const charVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -14,
    scale: 0.8,
    filter: "blur(6px)",
  },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      delay: index * 0.032,
    },
  }),
  exit: (index: number) => ({
    opacity: 0,
    x: 10,
    scale: 0.9,
    filter: "blur(4px)",
    transition: {
      duration: 0.22,
      ease: "easeIn",
      delay: index * 0.02,
    },
  }),
};

/**
 * Cycles through hero headline phrases with a staggered per-character blur,
 * scale, and horizontal slide transition powered by Motion.
 */
export default function RotatingHeroPhrase({
  phrases,
  intervalMs = 3800,
  className = "",
}: RotatingHeroPhraseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || phrases.length <= 1) {
      return;
    }

    let timerId: number | null = null;

    const startRotation = () => {
      if (timerId !== null || document.hidden) {
        return;
      }
      timerId = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % phrases.length);
      }, intervalMs);
    };

    const stopRotation = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRotation();
      } else {
        startRotation();
      }
    };

    startRotation();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopRotation();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [intervalMs, phrases.length, shouldReduceMotion]);

  const activePhrase = phrases[activeIndex % phrases.length] ?? "";
  const words = useMemo(() => tokenizePhrase(activePhrase), [activePhrase]);

  if (shouldReduceMotion || phrases.length <= 1) {
    return <span className={`block ${className}`.trim()}>{phrases[0] ?? ""}</span>;
  }

  return (
    <span className={`block ${className}`.trim()}>
      <span className="sr-only">{phrases[0]}</span>
      <span className="grid overflow-visible" aria-hidden="true">
        {phrases.map((phrase) => (
          <span
            key={`sizer-${phrase}`}
            className="[grid-area:1/1] invisible pointer-events-none select-none"
          >
            {phrase}
          </span>
        ))}
        <span className="[grid-area:1/1] overflow-visible">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activePhrase}
              variants={phraseVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="block overflow-visible"
            >
              {words.map((word, wordIdx) => (
                <React.Fragment key={`${activePhrase}-w-${wordIdx}`}>
                  {wordIdx > 0 ? " " : null}
                  <span className="inline-block whitespace-nowrap">
                    {word.chars.map((charItem) => (
                      <motion.span
                        key={charItem.index}
                        custom={charItem.index}
                        variants={charVariants}
                        className="inline-block"
                      >
                        {charItem.char}
                      </motion.span>
                    ))}
                  </span>
                </React.Fragment>
              ))}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </span>
  );
}
