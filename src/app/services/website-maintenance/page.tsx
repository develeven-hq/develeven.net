import type { Metadata } from "next";
import React from "react";
import ServiceHero from "@/components/sections/services/ServiceHero";
import ServiceCapabilities, {
  type CapabilityCardItem,
} from "@/components/sections/services/ServiceCapabilities";
import ServiceTechStack, {
  type ServiceStandardItem,
  type TechItem,
} from "@/components/sections/services/ServiceTechStack";
import FAQSection, { type FAQItem } from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import {
  CustomSoftwareIcon,
  FoundationIcon,
  InspectIcon,
  LayersIcon,
  MaintenanceIcon,
  ResilienceIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Website Maintenance",
  description:
    "Proactive security, uptime monitoring, and continuous updates without the technical overhead. Maintained by DevEleven.",
};

const capabilities: CapabilityCardItem[] = [
  {
    icon: <MaintenanceIcon size={20} />,
    label: "Uptime & monitoring",
    statement:
      "24/7 uptime tracking, performance metrics, and rapid issue resolution before users notice.",
  },
  {
    icon: <ResilienceIcon size={20} />,
    label: "Security & updates",
    statement:
      "Routine dependency patching, security scans, and firewall monitoring to prevent vulnerabilities.",
  },
  {
    icon: <InspectIcon size={20} />,
    label: "Speed optimization",
    statement:
      "Continuous Core Web Vitals checks, cache audits, and asset tuning to maintain fast page loads.",
  },
  {
    icon: <LayersIcon size={20} />,
    label: "Content & UI changes",
    statement:
      "Monthly engineer hours for new sections, copy adjustments, component updates, and design polishes.",
  },
  {
    icon: <FoundationIcon size={20} />,
    label: "Automated backups",
    statement:
      "Scheduled offsite backups with verified rollback procedures so your data stays safe.",
  },
  {
    icon: <CustomSoftwareIcon size={20} />,
    label: "Engineering on call",
    statement:
      "Direct communication with engineers for priority bug fixes, technical guidance, and advice.",
  },
];

const maintenancePillars = [
  {
    title: "Proactive uptime monitoring",
    description:
      "Continuous checks catch downtime, broken forms, and SSL expirations early.",
  },
  {
    title: "Verified dependency updates",
    description:
      "Packages and security patches are tested in staging before touching production.",
  },
  {
    title: "Direct engineer support",
    description:
      "Send bugs, copy tweaks, or new sections straight to the engineers maintaining your site.",
  },
];

const maintenanceStandards: ServiceStandardItem[] = [
  {
    title: "Baseline audit on onboarding",
    description:
      "Before touching production, we review dependencies, hosting, backups, and security risks so everyone sees the same picture.",
    icon: <InspectIcon size={20} />,
  },
  {
    title: "Staging before production",
    description:
      "Every dependency bump, patch, and UI tweak runs in a preview environment with smoke checks before going live.",
    icon: <ResilienceIcon size={20} />,
  },
  {
    title: "Transparent monthly upkeep",
    description:
      "No vague retainer hours. You get a concise summary of what changed, what improved, and what to prioritize next.",
    icon: <MaintenanceIcon size={20} />,
  },
];

const maintenanceTechs: TechItem[] = [
  { name: "Next.js", role: "Web platform", iconSrc: "/icons/tech/nextjs.svg" },
  { name: "React", role: "Frontend", iconSrc: "/icons/tech/react.svg" },
  {
    name: "TypeScript",
    role: "Type safety",
    iconSrc: "/icons/tech/typescript.svg",
  },
  { name: "Node.js", role: "Runtime", iconSrc: "/icons/tech/nodejs.svg" },
  {
    name: "PostgreSQL",
    role: "Database",
    iconSrc: "/icons/tech/postgresql.svg",
  },
  { name: "AWS", role: "Cloud & infra", iconSrc: "/icons/tech/aws.svg" },
];

const maintenanceFaqs: FAQItem[] = [
  {
    question: "Can you maintain a website you did not originally build?",
    answer:
      "Yes. Most of our maintenance clients come to us with existing codebases. We run an initial technical audit to identify risks and get things stabilized.",
  },
  {
    question: "How quickly do you respond to urgent downtime or bugs?",
    answer:
      "For critical downtime or broken workflows, our response window is within 1 to 2 hours. Routine updates and feature edits are handled during regular sprint cycles.",
  },
  {
    question: "What happens if we need more hours than our plan includes?",
    answer:
      "You can add extra development hours at a discounted retainer rate, or we can scope larger feature requests as a separate, fixed-price milestone.",
  },
  {
    question: "Do you handle hosting, domains, and DNS management?",
    answer:
      "Yes. We can manage your cloud infrastructure (Vercel, AWS, Cloudflare), renew SSL certificates, and configure DNS records as part of our service.",
  },
  {
    question: "Is there a long-term contract requirement?",
    answer:
      "No. Our maintenance retainers run on simple month-to-month terms. You can pause, adjust, or cancel with 30 days notice.",
  },
];

export default function WebsiteMaintenancePage() {
  return (
    <div className="w-full flex flex-col items-center bg-dv-bg">
      <ServiceHero
        title={
          <>
            Website maintenance
            <br />
            without the overhead.
          </>
        }
        lead="Proactive security patching, uptime monitoring, speed tuning, and ongoing UI updates handled directly by senior engineers."
        primaryCtaText="Start a project"
        primaryCtaHref="#contact"
        secondaryCtaText="View pricing"
        secondaryCtaHref="/pricing"
        windowTitle="status.develeven.net / maintenance"
        windowTag="Website maintenance"
        highlights={[
          "24/7 uptime checks and rapid incident triage",
          "Staging-tested package and security updates",
          "Flexible month-to-month terms with no lock-in",
        ]}
        obsidianShowcase={{
          icon: <MaintenanceIcon size={20} />,
          title: "Steady upkeep that keeps production calm",
          description:
            "No ticket queues or handoffs. Work directly with engineers who monitor, patch, and evolve your site month to month.",
          pillars: maintenancePillars,
        }}
      />
      <ServiceCapabilities
        heading="What we maintain and protect"
        description="Ongoing engineering care covering uptime, patches, backups, speed, and day-to-day updates."
        items={capabilities}
      />
      <ServiceTechStack
        heading="How we keep production dependable"
        description="Measured maintenance habits that prevent surprises and keep your stack healthy over time."
        ctaText="Compare plans"
        ctaHref="/pricing"
        standards={maintenanceStandards}
        techs={maintenanceTechs}
      />
      <FAQSection
        id="faq"
        faqs={maintenanceFaqs}
        description="Straight answers on existing sites, response times, DNS management, and terms."
        bgVariant="band"
      />
      <ContactSection
        headline={
          <>
            Keep your site fast,
            <br />
            secure, and up to date.
          </>
        }
      />
    </div>
  );
}
