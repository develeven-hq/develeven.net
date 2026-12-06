import React from "react";
import { CheckIcon } from "./Icons";

export default function CheckItem({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "inverse";
}) {
  const textColorClass =
    tone === "inverse" ? "text-dv-featured-text" : "text-dv-text";
  const iconColorClass =
    tone === "inverse" ? "text-dv-featured-ink" : "text-dv-muted";

  return (
    <div className="w-full flex items-start gap-2.5">
      <div className={`mt-0.5 flex items-center justify-center shrink-0 ${iconColorClass}`}>
        <CheckIcon size={15} />
      </div>
      <span
        className={`flex-1 ${textColorClass} text-sm font-normal font-sans leading-snug tracking-normal wrap-break-word`}
      >
        {children}
      </span>
    </div>
  );
}
