import React from "react";
import { CheckIcon } from "./Icons";

export default function CheckItem({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "inverse";
}) {
  const colorClass =
    tone === "inverse" ? "text-dv-featured-text" : "text-dv-text";

  return (
    <div className="w-full flex items-start gap-2.5">
      <div className="py-1.5 flex items-center justify-center shrink-0">
        <div className={`flex items-center justify-center shrink-0 ${colorClass}`}>
          <CheckIcon size={16} />
        </div>
      </div>
      <span
        className={`flex-1 ${colorClass} text-sm lg:text-base font-normal font-sans leading-6 tracking-normal wrap-break-word`}
      >
        {children}
      </span>
    </div>
  );
}
