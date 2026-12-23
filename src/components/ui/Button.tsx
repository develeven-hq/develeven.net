import React from "react";

type ButtonVariant = "primary" | "secondary" | "secondary-inset" | "dark";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
  href?: string;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  onClick,
  href,
  fullWidth = false,
}: ButtonProps) {
  const variantStyles = {
    primary:
      "bg-dv-btn-primary-bg text-dv-btn-primary-text hover:bg-dv-btn-primary-hover transition-colors duration-200 group",
    secondary:
      "bg-dv-control hover:bg-dv-control-hover text-dv-text transition-colors duration-200 group",
    "secondary-inset":
      "bg-dv-surface hover:bg-dv-surface-hover text-dv-text transition-colors duration-200 group",
    dark:
      "bg-dv-control text-dv-text hover:bg-dv-control-hover transition-colors duration-200 group",
  };

  const baseClasses = `h-10 px-5 rounded-full overflow-hidden justify-center items-center inline-flex font-sans text-sm font-medium leading-none whitespace-nowrap cursor-pointer shrink-0 ${
    fullWidth ? "w-full" : ""
  } ${variantStyles[variant]} ${className}`;

  const content = <span>{children}</span>;

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
}
