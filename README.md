# DevEleven (`develeven.net`)

Official website for **DevEleven**, an independent engineering studio crafting fast websites, custom software, and games built to last.

Built with Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS v4, and Motion. Every route is statically prerendered for speed, reliability, and clean SEO foundations.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Routes & Site Map](#routes--site-map)
- [Key Features](#key-features)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Getting Started](#getting-started)
- [Scripts & Quality Checks](#scripts--quality-checks)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Studio & Contact](#studio--contact)

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack, SSG) |
| Library | [React 19](https://react.dev/) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) |
| Animation | [Motion](https://motion.dev/) (`motion/react`) |
| Icons | [Lucide React](https://lucide.dev/) & custom SVG wrappers in `src/components/ui/Icons.tsx` |
| Typography | Google Sans via `next/font/google` |
| Linting | ESLint 9 with `eslint-config-next` |
| Hosting | [Vercel](https://vercel.com/) |

---

## Routes & Site Map

All 22 routes are statically generated at build time (`npm run build`).

| Route | Type | Description |
| :--- | :--- | :--- |
| `/` | Static | Studio homepage: interactive discipline hero, services bento grid, selected work showcase, engineering standards, studio pillars, FAQ band, and contact CTA |
| `/services` | Static | Services overview page with asymmetric 12-column bento grid and engagement models |
| `/services/web-development` | Static | Website development landing page with full-width macOS showcase, capabilities, standards, tech rail, and FAQ |
| `/services/custom-software` | Static | Custom software landing page covering SaaS products, internal tools, APIs, and database architecture |
| `/services/game-development` | Static | Game development landing page covering gameplay systems, prototyping, multiplatform builds, and profiling |
| `/services/website-maintenance` | Static | Website maintenance landing page with obsidian operational showcase, monitoring, patching, and support scope |
| `/work` | Static | Filterable work gallery (`All`, `Websites`, `Custom software`, `Games`) with animated tab indicator |
| `/work/orbit-operations` | SSG | Case study: Real-time operations platform for teams |
| `/work/afterlight-world` | SSG | Case study: Atmospheric 3D exploration game world |
| `/work/editorial-storefront` | SSG | Case study: Editorial storefront built for conversion |
| `/work/meridian-web-platform` | SSG | Case study: High-speed product marketing platform |
| `/pricing` | Static | Unified 4-column CSS Subgrid pricing sheet with USD/BDT switcher, comparison table, and pricing FAQ |
| `/about` | Static | Studio about page with workspace facts, engineering principles, core focus areas, and FAQ |
| `/contact` | Static | Dedicated project inquiry page with interactive brief builder (`mailto:` draft + copyable brief), direct channels, and next steps |
| `/privacy` | Static | Privacy Policy with sticky table of contents and local storage disclosures |
| `/terms` | Static | Terms of Service covering proposals, scope, IP ownership, and client responsibilities |
| `/sitemap.xml` | Static | Generated XML sitemap covering all static pages and dynamic `/work/[slug]` routes |
| `/robots.txt` | Static | Generated robots directive referencing `https://develeven.net/sitemap.xml` |
| `/opengraph-image` | Static | Generated `1200x630` OpenGraph preview image for social sharing |
| `/_not-found` | Static | Custom editorial 404 page with quick destination links |

---

## Key Features

- **Interactive Hero Showcase:** Split 12-column editorial header with rotating headline phrases (`RotatingHeroPhrase`), keyboard-accessible discipline tabs (`Websites`, `Custom software`, `Games`, `AI workflows`), and reduced-motion support via `<MotionConfig reducedMotion="user">`.
- **Full-Width macOS Window Showcases:** Dedicated service landing pages frame real product previews (or a structured obsidian operational summary for maintenance) inside a crisp single-frame window chrome with highlights strip.
- **Unified Pricing Sheet:** 4-column responsive CSS Subgrid layout (`Starter`, `Business`, `Store`, `Custom`) paired with a `@container`-responsive feature comparison matrix and a `USD` / `BDT` segmented currency switcher backed by URL query parameters, `localStorage` (`dv-currency`), and timezone detection (`Asia/Dhaka`).
- **Filterable Work Showcase & SSG Case Studies:** Discipline filtering on `/work` with smooth transitions and statically generated `/work/[slug]` detail pages featuring challenge/approach splits, deliverables, compact tech rails, and related projects.
- **Project Inquiry Workflow:** Structured inquiry form on `/contact` with service multi-select pills, keyboard-accessible budget radio group, client-side validation, pre-filled `mailto:` draft generation, and one-click brief copying.
- **Accessible Navigation Chrome:** 3-zone desktop header with scroll-direction reveal, anchored Services popover (hover, click, Escape focus restoration), mobile drawer with scroll lock, inverse obsidian footer with copyable email (`CopyableEmail`), and language preference selector (`develeven_lang`).
- **Editorial Legal Documentation:** Sticky table of contents, numbered hairline-divided sections, and plain-English disclosures for both `/privacy` and `/terms`.

---

## Project Structure

```text
.
├── public/
│   ├── icons/tech/              # SVG technology icons (React, Next.js, TypeScript, Unity, AWS, etc.)
│   └── images/                  # Product showcase previews and studio photography
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── pricing/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   ├── custom-software/page.tsx
│   │   │   ├── game-development/page.tsx
│   │   │   ├── web-development/page.tsx
│   │   │   └── website-maintenance/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── work/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── error.tsx            # Custom runtime error boundary
│   │   ├── globals.css          # Design tokens, surface ladder, FAQ/nav/pricing/work styles
│   │   ├── layout.tsx           # Root layout, Google Sans font, MotionProvider, SEO metadata, Navbar/Footer
│   │   ├── not-found.tsx        # Custom 404 page
│   │   ├── opengraph-image.tsx  # Generated OpenGraph social preview image
│   │   ├── page.tsx             # Homepage
│   │   ├── robots.ts            # Generated robots.txt
│   │   └── sitemap.ts           # Generated sitemap.xml
│   └── components/
│       ├── layout/              # Navbar, Footer
│       ├── sections/
│       │   ├── about/           # AboutContent, aboutData
│       │   ├── contact/         # ContactFormSection, contactData
│       │   ├── home/            # HeroSection, ServicesGrid, WorkShowcase, ProjectCard, ApproachSection, StudioSection, FAQSection
│       │   ├── legal/           # LegalDocumentLayout, legalData
│       │   ├── pricing/         # WebsitePricing, PricingCard, PricingComparison, CurrencySwitcher, PricingFAQ, pricingData
│       │   ├── services/        # ServiceHero, ServiceCapabilities, ServiceTechStack, ServicesOverview, servicesIndexData
│       │   ├── work/            # WorkGallery, workData
│       │   ├── ContactSection.tsx
│       │   └── FAQSection.tsx
│       └── ui/                  # Button, ArrowIcon, BrandLogo, CheckItem, CopyableEmail, Icons, LanguageSwitcher, MotionPrimitives, RotatingHeroPhrase
├── AGENTS.md                    # Design system & agent/contributor guidelines
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Design System

All design tokens live in `src/app/globals.css`, and full conventions are documented in [AGENTS.md](./AGENTS.md). Highlights:

- **Surface Ladder:** Pure white ground (`--dv-bg: #ffffff`), cool neutral cards (`--dv-card: #f7f8fa`), controls (`--dv-control: #f1f3f6`), card insets (`--dv-surface: #eef0f4`), and at most one tinted section band (`--dv-band: #f5f6f9`) per page.
- **Ink & Contrast:** Obsidian primary ink (`--dv-text: #111318`), lead ink (`--dv-lead: #3f4552`), muted ink (`--dv-muted: #5c6373`), and obsidian featured surfaces (`--dv-featured-bg: #111318`).
- **Borders & Elevation:** Crisp 1px hairlines (`--dv-border: #e6e8ee`) on cards, frames, and popovers; shadows reserved for floating overlays only. Inputs use `--dv-input-border: #cfd4de` darkening to `--dv-text` on focus.
- **Typography & Copy Rules:** Proportional figures only (no `font-mono` or `tabular-nums`), standard Tailwind type scale (no arbitrary `text-[...px]` classes, minimum `text-xs`), sentence case labels (no shouting all-caps), and no em-dashes.
- **Motion & Interaction:** Color transitions consistently use `transition-colors duration-200` with no opacity-based surface hovers. Scroll reveals and tab indicators honor `prefers-reduced-motion`.
- **Metadata:** `src/app/layout.tsx` defines the template `%s - DevEleven`, so every interior route exports a unique page title.

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** (repository tracks `package-lock.json`; `pnpm` also works if preferred locally)

### Installation

```bash
git clone https://github.com/develeven-hq/develeven.net.git
cd develeven.net
npm install
```

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Changes in `src/` hot-reload automatically.

> Note: No environment variables are required to run this site locally.

### Production Build & Preview

```bash
npm run build
npm run start
```

---

## Scripts & Quality Checks

### Package Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server with Turbopack |
| `npm run build` | Create an optimized production build and statically prerender all routes |
| `npm run start` | Serve the built production app locally |
| `npm run lint` | Run ESLint across the repository |

### Pre-PR Verification Checks

Run these checks before opening a pull request:

```bash
# 1. TypeScript type check
npx tsc --noEmit

# 2. ESLint on modified files
npx eslint src/path/to/changed-files

# 3. Design system compliance checks (should return 0 matches)
grep -rn "font-mono" src/components/
grep -rn "text-\[[0-9]*px\]" src/
grep -rn "hover:bg-dv-card/\|bg-dv-surface/" src/
grep -rn "tabular-nums\|tnum" src/

# 4. Production build
npm run build
```

---

## Deployment

The site is deployed on **Vercel**:

- Every pull request generates an isolated **Preview Deployment** automatically.
- Merges into `main` trigger the **Production Deployment** for [develeven.net](https://develeven.net).
- All routes are statically generated by Next.js with no required server runtime configuration or secrets.

---

## Contributing

1. **Branch from `main`** using a descriptive prefix:
   - `feat/<short-name>` for new pages or features
   - `fix/<short-name>` for bug fixes
   - `refactor/<short-name>` for design or code refactors
   - `docs/<short-name>` for documentation updates
2. **Keep PRs focused:** One feature or fix per branch makes review and rollback clean.
3. **Follow [AGENTS.md](./AGENTS.md):** Reuse existing components, tokens, and icons from `src/components/ui/Icons.tsx`.
4. **Commit style:** Use concise conventional commit messages (e.g., `feat: add custom 404 page`, `fix: restore Navbar closing brace`).
5. **Avoid committing unrelated lockfiles** if you use an alternate package manager locally.

---

## Studio & Contact

- **Website:** [develeven.net](https://develeven.net)
- **Email:** [contact@develeven.net](mailto:contact@develeven.net)
- **GitHub:** [github.com/develeven-hq](https://github.com/develeven-hq)
- **Discord:** [discord.gg/EzD8tqgtMn](https://discord.gg/EzD8tqgtMn)
- **X:** [x.com/DevElevenX](https://x.com/DevElevenX)
- **LinkedIn:** [linkedin.com/company/develeven-hq](https://linkedin.com/company/develeven-hq)

© 2026 DevEleven. All rights reserved.
