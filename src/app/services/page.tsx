import type { Metadata } from "next";
import React from "react";
import ServicesOverview from "@/components/sections/services/ServicesOverview";
import { SERVICES_INDEX_FAQS } from "@/components/sections/services/servicesIndexData";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, custom software, game development, and website maintenance engineered by DevEleven.",
};

export default function ServicesPage() {
  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      <ServicesOverview />
      <FAQSection
        id="services-faq"
        faqs={SERVICES_INDEX_FAQS}
        description="Straight answers on choosing the right engagement, combining services, and timelines."
        bgVariant="band"
      />
      <ContactSection
        headline={
          <>
            Not sure where to start?
            <br />
            Let’s scope it together.
          </>
        }
      />
    </div>
  );
}
