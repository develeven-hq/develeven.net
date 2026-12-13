import React from "react";
import { CheckIcon } from "./Icons";

export default function CheckItem({
  children,
  tone = "default",
  variant = "bare",
}: {
  children: React.ReactNode;
  tone?: "default" | "inverse";
  variant?: "bare" | "badge";
}) {
  const textColorClass =
    tone === "inverse" ? "text-dv-featured-text" : "text-dv-text";
  const bareIconColorClass =
    tone === "inverse" ? "text-dv-featured-ink" : "text-dv-text";
  const badgeIconColorClass =
    tone === "inverse" ? "text-dv-featured-ink" : "text-dv-muted";

  return (
    <div className="w-full flex items-start gap-2.5">
      {variant === "badge" ? (
        <div
          className={`mt-0.5 bg-dv-surface text-dv-text p-0.5 rounded-full flex items-center justify-center shrink-0 ${badgeIconColorClass}`}
        >
          <CheckIcon size={15} />
        </div>
      ) : (
        <CheckIcon
          size={14}
          className={`mt-1 shrink-0 ${bareIconColorClass}`}
          aria-hidden="true"
        />
      )}
      <span
        className={`flex-1 ${textColorClass} text-base font-normal font-sans leading-snug tracking-normal wrap-break-word`}
      >
        {children}
      </span>
    </div>
  );
}
