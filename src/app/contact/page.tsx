import type { Metadata } from "next";
import React from "react";
import ContactFormSection from "@/components/sections/contact/ContactFormSection";
import { CONTACT_FAQS } from "@/components/sections/contact/contactData";
import FAQSection from "@/components/sections/FAQSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with DevEleven. Tell us what you are building and speak directly with our engineers.",
};

export default function ContactPage() {
  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      <ContactFormSection />
      <FAQSection
        id="contact-faq"
        faqs={CONTACT_FAQS}
        description="Quick answers before you reach out."
        bgVariant="band"
      />
    </div>
  );
}
