import type { Metadata } from "next";
import React from "react";
import LegalDocumentLayout from "@/components/sections/legal/LegalDocumentLayout";
import { PRIVACY_DOCUMENT } from "@/components/sections/legal/legalData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How DevEleven handles project inquiries, website preferences, and personal data.",
};

export default function PrivacyPage() {
  return (
    <LegalDocumentLayout
      document={PRIVACY_DOCUMENT}
      siblingLink={{ label: "Terms of Service", href: "/terms" }}
    />
  );
}
