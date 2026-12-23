"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import CopyableEmail from "@/components/ui/CopyableEmail";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  BUDGET_OPTIONS,
  CONTACT_EMAIL,
  CONTACT_WHATSAPP_HREF,
  NEXT_STEPS,
  SERVICE_OPTIONS,
} from "@/components/sections/contact/contactData";

interface SubmittedBrief {
  name: string;
  email: string;
  company: string;
  services: string[];
  budget: string;
  brief: string;
  mailtoUrl: string;
  plainText: string;
}

export default function ContactFormSection() {
  const formId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    SERVICE_OPTIONS[0],
  ]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [brief, setBrief] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedBrief | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const budgetRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleBudgetKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % BUDGET_OPTIONS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + BUDGET_OPTIONS.length) % BUDGET_OPTIONS.length;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setBudget(BUDGET_OPTIONS[nextIndex]);
      budgetRefs.current[nextIndex]?.focus();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();
    const trimmedBrief = brief.trim();

    if (!trimmedName || !trimmedEmail || !trimmedBrief) {
      setError("Please fill in your name, email address, and project brief.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");

    const servicesList =
      selectedServices.length > 0 ? selectedServices : ["General inquiry"];
    const subjectParts = ["Project inquiry", trimmedCompany || trimmedName];
    const subject = subjectParts.join(" - ");

    const lines = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      ...(trimmedCompany ? [`Company / Project: ${trimmedCompany}`] : []),
      `Services: ${servicesList.join(", ")}`,
      `Estimated budget: ${budget}`,
      "",
      "Project brief:",
      trimmedBrief,
    ];
    const plainText = lines.join("\n");
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(plainText)}`;

    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      company: trimmedCompany,
      services: servicesList,
      budget,
      brief: trimmedBrief,
      mailtoUrl,
      plainText,
    });

    window.location.href = mailtoUrl;
  };

  const handleCopyBrief = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.plainText);
      setCopiedBrief(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      setCopiedBrief(false);
    }
  };

  const inputClasses =
    "w-full rounded-xl bg-dv-bg border border-dv-input-border px-4 py-3 text-sm sm:text-base font-normal font-sans text-dv-text placeholder:text-dv-muted focus:border-dv-text focus:outline-none transition-colors duration-200";

  return (
    <section className="w-full bg-dv-bg">
      <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 flex flex-col gap-12 lg:gap-14">
        {/* Top Split Editorial Header */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <Reveal
            trigger="mount"
            y={12}
            duration={0.45}
            className="lg:col-span-7"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal font-sans leading-[1.03] tracking-tight text-dv-text text-left">
              Start a conversation
              <br />
              with our engineers.
            </h1>
          </Reveal>

          <Reveal
            trigger="mount"
            y={14}
            delay={0.08}
            duration={0.48}
            className="lg:col-span-5 lg:pb-1"
          >
            <p className="text-base sm:text-lg text-dv-lead font-normal font-sans leading-relaxed max-w-lg">
              Share what you are building, your timeline, or a codebase you need
              help with. We read every brief directly and reply within one
              business day.
            </p>
          </Reveal>
        </div>

        {/* Main 12-Column Asymmetric Split */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Project Inquiry Form */}
          <Reveal
            trigger="mount"
            y={16}
            delay={0.12}
            duration={0.5}
            className="lg:col-span-7 rounded-2xl bg-dv-card border border-dv-border p-6 sm:p-8 lg:p-10"
          >
            {submitted ? (
              <div className="flex flex-col items-start gap-6">
                <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0">
                  <CheckIcon size={18} />
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl sm:text-3xl font-normal font-sans tracking-tight leading-snug text-dv-text">
                    Your inquiry is ready to send
                  </h2>
                  <p className="text-sm sm:text-base font-normal font-sans text-dv-lead leading-relaxed max-w-xl">
                    We prepared a draft in your email app addressed to{" "}
                    <span className="font-medium text-dv-text">
                      {CONTACT_EMAIL}
                    </span>
                    . If nothing opened, copy the brief below or open your email
                    app manually.
                  </p>
                </div>

                <dl className="w-full border-t border-b border-dv-border divide-y divide-dv-border">
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                    <dt className="text-sm font-normal font-sans text-dv-muted">
                      From
                    </dt>
                    <dd className="text-sm sm:text-base font-medium font-sans text-dv-text">
                      {submitted.name} ({submitted.email})
                    </dd>
                  </div>
                  {submitted.company && (
                    <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                      <dt className="text-sm font-normal font-sans text-dv-muted">
                        Company / Project
                      </dt>
                      <dd className="text-sm sm:text-base font-medium font-sans text-dv-text">
                        {submitted.company}
                      </dd>
                    </div>
                  )}
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                    <dt className="text-sm font-normal font-sans text-dv-muted">
                      Services
                    </dt>
                    <dd className="text-sm sm:text-base font-medium font-sans text-dv-text sm:text-right">
                      {submitted.services.join(", ")}
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                    <dt className="text-sm font-normal font-sans text-dv-muted">
                      Estimated budget
                    </dt>
                    <dd className="text-sm sm:text-base font-medium font-sans text-dv-text">
                      {submitted.budget}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={submitted.mailtoUrl}
                    className="group px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-dv-btn-primary-bg text-dv-btn-primary-text hover:bg-dv-btn-primary-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm sm:text-base font-medium font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
                  >
                    <span>Open email app</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-dv-surface hover:bg-dv-surface-hover text-dv-text transition-colors duration-200 inline-flex items-center gap-2 text-sm sm:text-base font-medium font-sans cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
                  >
                    {copiedBrief ? (
                      <CheckIcon size={16} />
                    ) : (
                      <CopyIcon size={16} />
                    )}
                    <span>{copiedBrief ? "Copied" : "Copy brief"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setCopiedBrief(false);
                    }}
                    className="px-3 py-2 rounded-full text-sm font-medium font-sans text-dv-muted hover:text-dv-text transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={`${formId}-name`}
                      className="text-sm font-medium font-sans text-dv-text"
                    >
                      Your name
                    </label>
                    <input
                      id={`${formId}-name`}
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className={inputClasses}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={`${formId}-email`}
                      className="text-sm font-medium font-sans text-dv-text"
                    >
                      Email address
                    </label>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-company`}
                    className="text-sm font-medium font-sans text-dv-text"
                  >
                    Company or project name{" "}
                    <span className="font-normal text-dv-muted">
                      (optional)
                    </span>
                  </label>
                  <input
                    id={`${formId}-company`}
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Inc."
                    className={inputClasses}
                  />
                </div>

                <fieldset className="flex flex-col gap-3">
                  <legend className="text-sm font-medium font-sans text-dv-text mb-3">
                    What are we building?
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((service) => {
                      const isActive = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => toggleService(service)}
                          className={`px-4 py-2 rounded-full text-sm font-medium font-sans transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
                            isActive
                              ? "bg-dv-btn-primary-bg text-dv-btn-primary-text"
                              : "bg-dv-surface hover:bg-dv-surface-hover text-dv-text"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset className="flex flex-col gap-3">
                  <legend className="text-sm font-medium font-sans text-dv-text mb-3">
                    Estimated budget
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label="Estimated budget"
                    className="flex flex-wrap gap-2"
                  >
                    {BUDGET_OPTIONS.map((option, index) => {
                      const isActive = budget === option;
                      return (
                        <button
                          key={option}
                          ref={(el) => {
                            budgetRefs.current[index] = el;
                          }}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => setBudget(option)}
                          onKeyDown={(e) => handleBudgetKeyDown(e, index)}
                          className={`px-4 py-2 rounded-full text-sm font-medium font-sans transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text ${
                            isActive
                              ? "bg-dv-btn-primary-bg text-dv-btn-primary-text"
                              : "bg-dv-surface hover:bg-dv-surface-hover text-dv-text"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-brief`}
                    className="text-sm font-medium font-sans text-dv-text"
                  >
                    Project brief
                  </label>
                  <textarea
                    id={`${formId}-brief`}
                    name="brief"
                    required
                    rows={5}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Tell us about what you are building, any existing links, and your target timeline."
                    className={`${inputClasses} resize-y min-h-32`}
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-sm font-medium font-sans text-dv-text"
                  >
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="group px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-dv-btn-primary-bg text-dv-btn-primary-text hover:bg-dv-btn-primary-hover transition-colors duration-200 inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-medium font-sans cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text"
                  >
                    <span>Prepare inquiry email</span>
                    <ArrowUpRight
                      size={18}
                      className="text-dv-btn-primary-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </button>

                  <p className="text-xs sm:text-sm font-normal font-sans text-dv-muted leading-relaxed">
                    Opens your email app pre-filled with your brief.
                  </p>
                </div>
              </form>
            )}
          </Reveal>

          {/* Right: Direct Channels & What Happens Next */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-5">
            <Reveal
              trigger="mount"
              y={16}
              delay={0.18}
              duration={0.5}
              className="rounded-2xl bg-dv-card border border-dv-border p-6 sm:p-7 flex flex-col divide-y divide-dv-border"
            >
              <div className="pb-5 flex items-start gap-4">
                <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0 mt-0.5">
                  <MailIcon size={18} />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-sm font-normal font-sans text-dv-muted">
                    Email
                  </span>
                  <CopyableEmail tone="default" />
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0 mt-0.5">
                  <WhatsAppIcon size={18} />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-sm font-normal font-sans text-dv-muted">
                    WhatsApp
                  </span>
                  <a
                    href={CONTACT_WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm sm:text-base font-medium font-sans text-dv-text hover:underline underline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dv-text rounded-sm"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight
                      size={15}
                      className="text-dv-muted group-hover:text-dv-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </a>
                </div>
              </div>

              <div className="pt-5 flex items-start gap-4">
                <div className="size-10 rounded-lg bg-dv-surface text-dv-text flex items-center justify-center shrink-0 mt-0.5">
                  <MapPinIcon size={18} />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-sm font-normal font-sans text-dv-muted">
                    Studio & response
                  </span>
                  <span className="text-sm sm:text-base font-medium font-sans text-dv-text">
                    Dhaka (UTC+6), working worldwide
                  </span>
                  <span className="text-sm font-normal font-sans text-dv-lead">
                    Replies within one business day.
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal
              trigger="mount"
              y={16}
              delay={0.22}
              duration={0.5}
              className="rounded-2xl bg-dv-card border border-dv-border p-6 sm:p-7 flex flex-col gap-4"
            >
              <h2 className="text-base font-medium font-sans text-dv-text">
                What happens next
              </h2>

              <ol className="flex flex-col divide-y divide-dv-border">
                {NEXT_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
                  >
                    <span className="text-sm font-medium font-sans text-dv-muted mt-0.5 shrink-0">
                      {step.number}
                    </span>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-sm sm:text-base font-medium font-sans text-dv-text">
                        {step.title}
                      </span>
                      <span className="text-sm font-normal font-sans text-dv-lead leading-relaxed">
                        {step.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
