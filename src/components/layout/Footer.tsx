import React from "react";
import Link from "next/link";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import {
  LinkedInIcon,
  XSocialIcon,
  DiscordIcon,
  GitHubIcon,
  BrandLogo,
} from "@/components/ui/Icons";

const footerGroups = [
  {
    title: "Services",
    links: [
      { label: "Website Development", href: "/services/web-development" },
      { label: "Custom Software", href: "/services/custom-software" },
      { label: "Game Development", href: "/services/game-development" },
      { label: "Website Maintenance", href: "/services/website-maintenance" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Selected Work", href: "/#work" },
      { label: "Approach", href: "/#approach" },
      { label: "Process", href: "/#process" },
      { label: "About Studio", href: "/#studio" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Pricing FAQ", href: "/pricing#pricing-faq" },
      { label: "Common Questions", href: "/#faq" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

const socialLinks = [
  {
    label: "DevEleven on GitHub",
    href: "https://github.com/develeven-hq",
    icon: GitHubIcon,
    size: 18,
  },
  {
    label: "DevEleven on Discord",
    href: "https://discord.gg/EzD8tqgtMn",
    icon: DiscordIcon,
    size: 18,
  },
  {
    label: "DevEleven on X",
    href: "https://x.com/DevElevenX",
    icon: XSocialIcon,
    size: 16,
  },
  {
    label: "DevEleven on LinkedIn",
    href: "https://linkedin.com/company/develeven-hq",
    icon: LinkedInIcon,
    size: 18,
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-14 sm:pt-16 lg:pt-20 pb-12 flex flex-col gap-12 lg:gap-16">
        {/* Tier 1: Asymmetric 12-Column Editorial Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Brand Column */}
          <div className="lg:col-span-5 flex flex-col items-start justify-between gap-8">
            <div className="flex flex-col items-start gap-4 max-w-sm">
              <BrandLogo href="/" size={26} withText textSize="text-xl" />
              <p className="text-dv-muted text-sm sm:text-base font-normal font-sans leading-relaxed">
                Independent engineering studio crafting websites, custom software, and games built to last.
              </p>
            </div>

            <div className="flex flex-col items-start gap-1.5">
              <a
                href="mailto:contact@develeven.net"
                className="text-dv-text text-sm sm:text-base font-medium font-sans hover:underline underline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-sm"
              >
                contact@develeven.net
              </a>
              <span className="text-dv-muted text-xs sm:text-sm font-normal font-sans">
                RP, BD · Working worldwide
              </span>
            </div>
          </div>

          {/* Right Sitemap Columns */}
          <div className="lg:col-span-7">
            <nav
              aria-label="Footer"
              className="w-full grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-10"
            >
              {footerGroups.map((group) => (
                <div key={group.title} className="flex flex-col items-start gap-4">
                  <h2 className="text-dv-muted text-sm font-normal font-sans">
                    {group.title}
                  </h2>
                  <ul className="flex flex-col items-start gap-3">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-dv-lead hover:text-dv-text text-sm sm:text-base font-medium font-sans hover:underline underline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-sm"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Tier 2: Bottom Utility Bar */}
        <div className="w-full pt-8 border-t border-dv-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <p className="text-dv-muted text-xs sm:text-sm font-normal font-sans">
            © 2026 DevEleven. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2">
              {socialLinks.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="min-w-10 min-h-10 rounded-full bg-dv-control hover:bg-dv-control-hover text-dv-lead hover:text-dv-text transition-colors duration-200 inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
                  >
                    <IconComponent size={item.size} />
                  </a>
                );
              })}
            </div>

            <LanguageSwitcher direction="up" />
          </div>
        </div>
      </div>
    </footer>
  );
}
