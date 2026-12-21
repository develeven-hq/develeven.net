"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ArrowIcon from "@/components/ui/ArrowIcon";
import {
  MenuIcon,
  CloseIcon,
  BrandLogo,
  ChevronDownIcon,
  WebDevIcon,
  CustomSoftwareIcon,
  GameDevIcon,
  MaintenanceIcon,
  ArrowRight,
} from "@/components/ui/Icons";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

interface NavLinkItem {
  label: string;
  href: string;
  targetId?: string;
}

interface ServiceDropdownItem {
  title: string;
  href: string;
  targetId?: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
}

const navLinks: NavLinkItem[] = [
  { label: "Services", href: "/#services", targetId: "services" },
  { label: "Work", href: "/#work", targetId: "work" },
  { label: "Approach", href: "/#approach", targetId: "approach" },
  { label: "Studio", href: "/#studio", targetId: "studio" },
  { label: "Pricing", href: "/pricing" },
];

const servicesList: ServiceDropdownItem[] = [
  {
    title: "Website development",
    href: "/services/web-development",
    icon: WebDevIcon,
  },
  {
    title: "Custom software",
    href: "/services/custom-software",
    icon: CustomSoftwareIcon,
  },
  {
    title: "Game development",
    href: "/services/game-development",
    icon: GameDevIcon,
  },
  {
    title: "Website maintenance",
    href: "/services/website-maintenance",
    icon: MaintenanceIcon,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileServicesOpenPath, setMobileServicesOpenPath] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const servicesWrapperRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const hoverPreviewRef = useRef(false);

  const isMobileMenuOpen = mobileMenuPath === pathname;
  const isServicesOpen = servicesOpenPath === pathname;
  const isMobileServicesOpen = mobileServicesOpenPath === pathname;
  const isServicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  const setIsMobileMenuOpen = (
    next: boolean | ((prev: boolean) => boolean)
  ) => {
    setMobileMenuPath((prevPath) => {
      const prev = prevPath === pathname;
      const open = typeof next === "function" ? next(prev) : next;
      return open ? pathname : null;
    });
  };

  const setIsServicesOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setServicesOpenPath((prevPath) => {
      const prev = prevPath === pathname;
      const open = typeof next === "function" ? next(prev) : next;
      return open ? pathname : null;
    });
  };

  const setIsMobileServicesOpen = (
    next: boolean | ((prev: boolean) => boolean)
  ) => {
    setMobileServicesOpenPath((prevPath) => {
      const prev = prevPath === pathname;
      const open = typeof next === "function" ? next(prev) : next;
      return open ? pathname : null;
    });
  };

  const clearCloseTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleServicesPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover)").matches &&
      e.pointerType !== "touch"
    ) {
      clearCloseTimeout();
      if (!isServicesOpen) {
        hoverPreviewRef.current = true;
        setIsServicesOpen(true);
      }
    }
  };

  const handleServicesPointerLeave = () => {
    clearCloseTimeout();
    timeoutRef.current = setTimeout(() => {
      hoverPreviewRef.current = false;
      setIsServicesOpen(false);
    }, 160);
  };

  const handleServicesTriggerClick = () => {
    clearCloseTimeout();
    if (isServicesOpen && hoverPreviewRef.current) {
      hoverPreviewRef.current = false;
      return;
    }
    hoverPreviewRef.current = false;
    setIsServicesOpen((prev) => !prev);
  };

  const handleServicesBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const related = e.relatedTarget as Node | null;
    if (related && servicesWrapperRef.current && !servicesWrapperRef.current.contains(related)) {
      hoverPreviewRef.current = false;
      setIsServicesOpen(false);
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    targetId?: string
  ) => {
    hoverPreviewRef.current = false;
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);

    // If logo or home link
    if (href === "/") {
      if (pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.pushState(null, "", "/");
      }
      return;
    }

    // If pricing link
    if (href === "/pricing") {
      if (pathname === "/pricing") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    // If services overview link
    if (href === "/services") {
      if (pathname === "/services") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    // If contact link
    if (href === "/contact") {
      if (pathname === "/contact") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    // If navigating to the active service page, smoothly scroll to top
    if (href.startsWith("/services/") && pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Anchor-based links (e.g. /#services, /#work, /#approach, /#studio, /#contact)
    if (targetId) {
      const element = document.getElementById(targetId);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", href);
      } else {
        e.preventDefault();
        router.push(href);
      }
    }
  };

  // Show navbar when scrolling back up; hide when scrolling down; track scroll state for hairline
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let accumulatedDelta = 0;
    let rafId: number | null = null;

    const initRafId = window.requestAnimationFrame(() => {
      setIsScrolled(window.scrollY > 8);
    });

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const currentScrollY = window.scrollY;

        setIsScrolled(currentScrollY > 8);

        // Always visible at the top of the page
        if (currentScrollY <= 80) {
          setIsVisible(true);
          accumulatedDelta = 0;
          lastScrollY = currentScrollY;
          return;
        }

        const diff = currentScrollY - lastScrollY;

        // Close services popover on substantial scroll
        if (Math.abs(diff) > 15) {
          hoverPreviewRef.current = false;
          setServicesOpenPath(null);
        }

        // Reset accumulated delta when scroll direction changes
        if (
          (diff > 0 && accumulatedDelta < 0) ||
          (diff < 0 && accumulatedDelta > 0)
        ) {
          accumulatedDelta = 0;
        }

        accumulatedDelta += diff;

        if (accumulatedDelta > 20) {
          setIsVisible(false);
        } else if (accumulatedDelta < -15) {
          setIsVisible(true);
        }

        lastScrollY = currentScrollY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(initRafId);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Outside pointerdown closes Services popover when open
  useEffect(() => {
    if (!isServicesOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        servicesWrapperRef.current &&
        !servicesWrapperRef.current.contains(e.target as Node)
      ) {
        hoverPreviewRef.current = false;
        setServicesOpenPath(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isServicesOpen]);

  // Close on Escape key press and restore trigger focus if focus was inside Services
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const activeEl = document.activeElement;
        const focusInServices =
          isServicesOpen &&
          servicesWrapperRef.current &&
          activeEl &&
          servicesWrapperRef.current.contains(activeEl);

        hoverPreviewRef.current = false;
        setMobileMenuPath(null);
        setServicesOpenPath(null);

        if (focusInServices) {
          servicesTriggerRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isServicesOpen]);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      <header
        className={`w-full fixed top-0 left-0 right-0 z-50 bg-dv-bg/90 backdrop-blur-md border-b transition-[translate,transform,border-color,background-color] duration-300 ease-in-out motion-reduce:transition-none ${
          isScrolled && !isMobileMenuOpen
            ? "border-dv-border"
            : "border-transparent"
        } ${
          isVisible || isMobileMenuOpen || isServicesOpen
            ? "translate-y-0"
            : "-translate-y-full"
        }`}
      >
        <div className="w-full max-w-8xl mx-auto h-18 px-6 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] xl:items-center gap-4">
          {/* Left Zone: Brand Logo */}
          <div className="flex items-center justify-self-start">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className="flex items-center gap-3 overflow-hidden group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
            >
              <BrandLogo
                size={24}
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-200"
              />
              <span className="text-dv-text text-lg font-medium font-sans">
                DevEleven
              </span>
            </Link>
          </div>

          {/* Center Zone: Desktop Navigation links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5"
          >
              {navLinks.map((link) => {
                if (link.label === "Services") {
                  const triggerActive = isServicesOpen || isServicesActive;
                  return (
                    <div
                      key={link.label}
                      ref={servicesWrapperRef}
                      onPointerEnter={handleServicesPointerEnter}
                      onPointerLeave={handleServicesPointerLeave}
                      onBlur={handleServicesBlur}
                      className="relative inline-flex items-center"
                    >
                      <button
                        ref={servicesTriggerRef}
                        type="button"
                        onClick={handleServicesTriggerClick}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium tracking-normal font-sans transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
                          triggerActive
                            ? "bg-dv-control text-dv-text"
                            : "text-dv-lead hover:text-dv-text hover:bg-dv-control"
                        }`}
                        aria-expanded={isServicesOpen}
                        aria-controls="services-popover"
                      >
                        <span>Services</span>
                        <ChevronDownIcon
                          size={14}
                          className={`transition-transform duration-200 shrink-0 ${
                            isServicesOpen
                              ? "rotate-180 text-dv-text"
                              : isServicesActive
                              ? "text-dv-text"
                              : "text-dv-lead"
                          }`}
                        />
                      </button>

                      {/* Compact Anchored Services Popover */}
                      <div
                        id="services-popover"
                        data-open={isServicesOpen}
                        inert={!isServicesOpen}
                        className="dv-nav-popover absolute left-0 top-full pt-2.5 z-50"
                      >
                        <div className="w-72 bg-dv-band-card border border-dv-border rounded-2xl shadow-lg p-1.5">
                          <ul className="flex flex-col gap-0.5">
                            {servicesList.map((service) => {
                              const IconComponent = service.icon;
                              const isCurrentService = pathname === service.href;
                              return (
                                <li key={service.title}>
                                  <Link
                                    href={service.href}
                                    aria-current={
                                      isCurrentService ? "page" : undefined
                                    }
                                    onClick={(e) => {
                                      hoverPreviewRef.current = false;
                                      setIsServicesOpen(false);
                                      handleNavClick(
                                        e,
                                        service.href,
                                        service.targetId
                                      );
                                    }}
                                    className={`group flex items-center gap-3 px-2.5 py-2 rounded-xl transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
                                      isCurrentService
                                        ? "bg-dv-card"
                                        : "hover:bg-dv-card"
                                    }`}
                                  >
                                    <div
                                      className={`size-8 rounded-lg flex items-center justify-center text-dv-text shrink-0 transition-colors duration-200 ${
                                        isCurrentService
                                          ? "bg-dv-surface"
                                          : "bg-dv-card group-hover:bg-dv-surface"
                                      }`}
                                    >
                                      <IconComponent size={16} />
                                    </div>
                                    <span className="flex-1 text-sm font-medium font-sans text-dv-text">
                                      {service.title}
                                    </span>
                                    <ArrowRight
                                      size={14}
                                      className={`text-dv-muted shrink-0 transition-all duration-200 ${
                                        isCurrentService
                                          ? "opacity-100 translate-x-0"
                                          : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
                                      }`}
                                    />
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>

                          <div className="mt-1.5 pt-1.5 border-t border-dv-border">
                            <Link
                              href="/services"
                              onClick={(e) => {
                                hoverPreviewRef.current = false;
                                setIsServicesOpen(false);
                                handleNavClick(e, "/services");
                              }}
                              className="group w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium font-sans text-dv-lead hover:text-dv-text hover:bg-dv-card transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
                            >
                              <span>View all services</span>
                              <ArrowRight
                                size={13}
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                const isPricing = link.href === "/pricing";
                const isActive = isPricing && pathname === "/pricing";
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => handleNavClick(e, link.href, link.targetId)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium tracking-normal font-sans transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
                      isActive
                        ? "bg-dv-control text-dv-text"
                        : "text-dv-lead hover:text-dv-text hover:bg-dv-control"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

          {/* Right Zone: Desktop Actions (Language Switcher + CTA Button) */}
          <div className="hidden lg:flex items-center justify-end gap-3 shrink-0">
            <LanguageSwitcher />
            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="h-10 px-4.5 bg-dv-btn-primary-bg text-dv-btn-primary-text rounded-full flex items-center gap-2.5 overflow-hidden hover:bg-dv-btn-primary-hover transition-colors duration-200 group cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
            >
              <span className="text-sm font-medium font-sans">
                Let&apos;s talk
              </span>
              <ArrowIcon color="dark" size="md" />
            </Link>
          </div>

          {/* Mobile Controls (CTA + Hamburger, Language stays cleanly inside drawer) */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="h-9 px-3.5 bg-dv-btn-primary-bg text-dv-btn-primary-text rounded-full flex items-center gap-1.5 hover:bg-dv-btn-primary-hover transition-colors duration-200 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
            >
              <span className="text-xs sm:text-sm font-medium font-sans">
                Let&apos;s talk
              </span>
              <ArrowIcon color="dark" size="md" />
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 rounded-full bg-dv-control flex items-center justify-center text-dv-text transition-colors duration-200 cursor-pointer hover:bg-dv-control-hover shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileMenuOpen ? (
                <CloseIcon size={20} color="var(--color-dv-text)" />
              ) : (
                <MenuIcon size={20} color="var(--color-dv-text)" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        data-open={isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className="dv-nav-drawer lg:hidden fixed inset-x-0 top-18 bottom-0 bg-dv-bg/98 backdrop-blur-md border-t border-dv-border z-40 flex flex-col overflow-y-auto"
      >
        <nav
          aria-label="Mobile"
          className="w-full flex flex-col gap-1 px-6 sm:px-8 pt-4 pb-8"
        >
          {navLinks.map((link) => {
            if (link.label === "Services") {
              return (
                <div
                  key={link.label}
                  className="w-full flex flex-col border-b border-dv-border pb-2 mb-1"
                >
                  <button
                    type="button"
                    onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                    className={`w-full min-h-11 px-3 py-2.5 rounded-xl flex items-center justify-between text-base font-medium font-sans transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
                      isServicesActive || isMobileServicesOpen
                        ? "bg-dv-card text-dv-text"
                        : "text-dv-text hover:bg-dv-card"
                    }`}
                    aria-expanded={isMobileServicesOpen}
                    aria-controls="mobile-services-accordion"
                  >
                    <span>Services</span>
                    <ChevronDownIcon
                      size={16}
                      className={`transition-transform duration-200 text-dv-muted ${
                        isMobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    id="mobile-services-accordion"
                    data-open={isMobileServicesOpen}
                    inert={!isMobileServicesOpen}
                    className="dv-nav-accordion"
                  >
                    <div className="dv-nav-accordion-inner">
                      <div className="flex flex-col gap-1 pl-3 pt-2 pb-2 border-l border-dv-border ml-3 my-1">
                        {servicesList.map((service) => {
                          const IconComponent = service.icon;
                          const isCurrentService = pathname === service.href;
                          return (
                            <Link
                              key={service.title}
                              href={service.href}
                              aria-current={
                                isCurrentService ? "page" : undefined
                              }
                              onClick={(e) => {
                                setIsMobileMenuOpen(false);
                                handleNavClick(
                                  e,
                                  service.href,
                                  service.targetId
                                );
                              }}
                              className={`px-2.5 py-2 rounded-xl transition-colors duration-200 flex items-center gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
                                isCurrentService
                                  ? "bg-dv-card"
                                  : "hover:bg-dv-card"
                              }`}
                            >
                              <div
                                className={`size-8 rounded-lg flex items-center justify-center text-dv-text shrink-0 transition-colors duration-200 ${
                                  isCurrentService
                                    ? "bg-dv-surface"
                                    : "bg-dv-card group-hover:bg-dv-surface"
                                }`}
                              >
                                <IconComponent size={16} />
                              </div>
                              <span className="text-sm font-medium font-sans text-dv-text">
                                {service.title}
                              </span>
                            </Link>
                          );
                        })}
                        <Link
                          href="/services"
                          onClick={(e) => {
                            setIsMobileMenuOpen(false);
                            handleNavClick(e, "/services");
                          }}
                          className="group min-h-10 px-2.5 py-2 rounded-lg text-xs font-medium font-sans text-dv-lead hover:text-dv-text hover:bg-dv-card inline-flex items-center gap-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
                        >
                          <span>View all services</span>
                          <ArrowRight
                            size={13}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            const isPricing = link.href === "/pricing";
            const isActive = isPricing && pathname === "/pricing";
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => handleNavClick(e, link.href, link.targetId)}
                className={`min-h-11 px-3 py-2.5 rounded-xl text-base font-medium font-sans tracking-normal transition-colors duration-200 flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
                  isActive
                    ? "bg-dv-card text-dv-text"
                    : "text-dv-lead hover:text-dv-text hover:bg-dv-card"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="w-full pt-4 mt-2 border-t border-dv-border flex items-center justify-between">
            <span className="text-xs font-medium font-sans text-dv-muted tracking-wide">
              Language
            </span>
            <LanguageSwitcher direction="up" />
          </div>
        </nav>
      </div>

      {/* Layout spacer so page content starts cleanly below the fixed header */}
      <div className="w-full h-18 shrink-0" aria-hidden="true" />
    </>
  );
}
