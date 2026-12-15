"use client";

import React from "react";
import { MotionConfig, motion, type ViewportOptions } from "motion/react";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_VIEWPORT: ViewportOptions = {
  once: true,
  amount: "some",
  margin: "0px 0px -60px 0px",
};

/**
 * Global Motion configuration honoring the user's OS reduced-motion setting.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export interface RevealProps {
  children: React.ReactNode;
  as?: "div" | "article" | "header" | "section";
  y?: number;
  delay?: number;
  duration?: number;
  trigger?: "inView" | "mount";
  className?: string;
}

/**
 * Subtle editorial fade-and-rise reveal used selectively for section headers,
 * primary cards, and key content blocks.
 */
export function Reveal({
  children,
  as = "div",
  y = 16,
  delay = 0,
  duration = 0.52,
  trigger = "inView",
  className,
}: RevealProps) {
  const initial = { opacity: 0, y };
  const target = { opacity: 1, y: 0 };
  const transition = { duration, delay, ease: MOTION_EASE };

  const motionProps =
    trigger === "mount"
      ? { initial, animate: target, transition, className }
      : {
          initial,
          whileInView: target,
          viewport: MOTION_VIEWPORT,
          transition,
          className,
        };

  if (as === "article") {
    return <motion.article {...motionProps}>{children}</motion.article>;
  }
  if (as === "header") {
    return <motion.header {...motionProps}>{children}</motion.header>;
  }
  if (as === "section") {
    return <motion.section {...motionProps}>{children}</motion.section>;
  }
  return <motion.div {...motionProps}>{children}</motion.div>;
}
