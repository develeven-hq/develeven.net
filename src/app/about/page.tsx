import type { Metadata } from "next";
import React from "react";
import AboutContent from "@/components/sections/about/AboutContent";
import { ABOUT_FAQS } from "@/components/sections/about/aboutData";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet DevEleven, an independent engineer-led studio building websites, custom software, and games.",
};

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      <AboutContent />
      <FAQSection
        id="about-faq"
        faqs={ABOUT_FAQS}
        description="Common questions about our studio, workflow, and timezone coverage."
        bgVariant="band"
      />
      <ContactSection
        headline={
          <>
            Looking for a dependable
            <br />
            engineering partner?
          </>
        }
      />
    </div>
  );
}
