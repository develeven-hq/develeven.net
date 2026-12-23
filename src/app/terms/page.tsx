import type { Metadata } from "next";
import React from "react";
import LegalDocumentLayout from "@/components/sections/legal/LegalDocumentLayout";
import { TERMS_DOCUMENT } from "@/components/sections/legal/legalData";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing use of develeven.net and engineering engagements with DevEleven.",
};

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      document={TERMS_DOCUMENT}
      siblingLink={{ label: "Privacy Policy", href: "/privacy" }}
    />
  );
}
