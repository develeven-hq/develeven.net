import React from "react";
import { ArrowRight, ArrowUpRight } from "./Icons";

interface ArrowIconProps {
  color?: "dark" | "light" | "dim";
  size?: "sm" | "md" | "lg";
  direction?: "right" | "up-right";
  className?: string;
}

export default function ArrowIcon({
  color = "light",
  size = "md",
  direction = "right",
  className = "",
}: ArrowIconProps) {
  const strokeColor =
    color === "dark"
      ? "var(--color-dv-btn-primary-text)"
      : color === "dim"
        ? "var(--color-dv-muted)"
        : "var(--color-dv-text)";

  const dimension = size === "lg" ? 22 : size === "sm" ? 16 : 18;

  if (direction === "up-right") {
    return (
      <ArrowUpRight
        size={dimension}
        color={strokeColor}
        className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none ${className}`}
      />
    );
  }

  return (
    <ArrowRight
      size={dimension}
      color={strokeColor}
      className={`transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none ${className}`}
    />
  );
}
