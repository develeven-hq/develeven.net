import type { Metadata } from "next";
import React from "react";
import WorkGallery from "@/components/sections/work/WorkGallery";
import { WORK_FAQS } from "@/components/sections/work/workData";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected websites, custom software, and game development projects built by DevEleven.",
};

export default function WorkPage() {
  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      <WorkGallery />
      <FAQSection
        id="work-faq"
        faqs={WORK_FAQS}
        description="Common questions about our project scope, confidentiality, and how we collaborate."
        bgVariant="band"
      />
      <ContactSection
        headline={
          <>
            Have a project in mind?
            <br />
            Let’s build it together.
          </>
        }
      />
    </div>
  );
}
