import React from "react";
import CheckItem from "@/components/ui/CheckItem";

const includedItems = [
  "Full ownership of your code and content",
  "Responsive, accessible build",
  "Launch and handover call",
  "Written scope and price before work begins",
];

export default function PlanIncludes() {
  return (
    <div className="w-full py-6 sm:py-8 flex flex-col gap-4">
      <h3 className="text-base font-normal font-sans text-dv-muted">
        Every plan includes
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-3">
        {includedItems.map((item) => (
          <CheckItem key={item}>{item}</CheckItem>
        ))}
      </div>
    </div>
  );
}
