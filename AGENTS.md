# DevEleven Agent Guidelines & Design System

This file serves as the persistent source of truth for all AI agents working on **DevEleven** (`develeven.net`). Any new page, component, or refactoring in this project must adhere strictly to the typography system, layout standards, iconography, and design preferences outlined below.

---

## 1. Skills & Methodologies Used

- **Skill**: `modern-web-guidance` (Modern Web Development Best Practices).
- **Core Principles**:
  - Prefer relative units (`rem`) over arbitrary `px` for font sizing.
  - Use unitless, proportional line-heights (`leading-[0.98]`, `leading-[1.08]`, `leading-tight`, `leading-relaxed`).
  - Standard Tailwind modular type scale (`text-xs` up to `text-8xl`), strictly eliminating arbitrary pixel font classes (`text-[...px]`).
  - Strong visual hierarchy through deliberate weight separation (Headings in `font-bold`, interactive in `font-semibold`, metadata in `font-medium`, reading copy in `font-normal`).
  - High accessible contrast on the pure white ground (`#ffffff`): `#111318` obsidian primary ink, `#5c6373` muted text, `#3f4552` leads.

---

## 2. Typography Standard

### Font Configuration
- **Universal Typeface**: **Mona Sans** (`next/font/local` via `src/app/fonts/MonaSans-Variable.woff2`).
- **No Monospace (including monospaced figures)**: Avoid monospace fonts (`IBM_Plex_Mono`, `font-mono`) across the entire website. All labels, tags, code snippets, numbers, prices and badges must use `font-sans` (Mona Sans) with its default proportional figures. Never apply `tabular-nums`, `font-variant-numeric: tabular-nums` or `font-feature-settings: "tnum"`, because they make prices and stats look monospaced.
- **No Arbitrary Sizes**: Never use arbitrary pixel classes (e.g., `text-[26px]`, `text-[11px]`). Use only standard Tailwind sizing classes.
- **Minimum Font Size Limit**: No text may ever be smaller than `text-xs` (12px / 0.75rem).
- **No All-Caps (Avoid Whole Uppercase)**: Never style whole phrases, section labels, deliverables, or badges in shouting all-caps (e.g., do NOT use `01 / WHAT WE BUILD` or `PROJECT BRIEF + ROADMAP`). Use clean sentence or title case (e.g., `01 / What we build`, `Marketing sites / E-commerce`, `Built with intent`). Standard industry acronyms are permitted (`SaaS`, `API`, `CMS`, `SEO`, `USD`, `MVP`, `FAQ`, `DevOps`).
- **No Em-Dashes**: Never use em-dashes (`—`) anywhere across the pages, copy, headings, metadata, or titles. Use standard hyphens (`-`), en-dashes (`–`) for numeric ranges (e.g., `$600–1,000`), or natural punctuation (commas, colons, parentheses) instead.

### Typographic Scale & Hierarchy Table

| Tier | UI Role | Tailwind Size | Tailwind Weight | Tracking & Leading | Color Tokens |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L1: Display / H1** | Page & Hero main titles | `text-5xl sm:text-7xl lg:text-8xl` | `font-normal` (400) | `tracking-tight leading-tight` / `leading-[1.02]` | `text-dv-text` |
| **L2: Section Headings / H2** | Major section headers (`h2`) - centered, clean, non-dramatic | `text-3xl sm:text-4xl lg:text-5xl` | `font-normal` (400) | `text-center tracking-tight leading-tight` | `text-dv-text` |
| **L3: Card Label** | Quiet label inside a feature card (Services, Studio, Approach, Engagement) | `text-base` | `font-normal` (400) | `tracking-normal` | `text-dv-muted` |
| **L3b: Card Statement** | The prominent line directly below a card label | `text-base sm:text-lg` | `font-normal` (400) | `leading-snug` | `text-dv-text` |
| **L3c: Slogan Card Heading** | Oversized heading inside slogan / CTA cards | `text-2xl sm:text-3xl lg:text-4xl` | `font-normal` (400) | `tracking-tight leading-snug` | `text-dv-text` |
| **L3d: Named Card Title** | Work project names, pricing tier names, process stage names | `text-xl sm:text-2xl` | `font-medium` (500) | `tracking-normal leading-snug` | `text-dv-text` |
| **L4: Prices & Large Stats** | Pricing tiers (`$600–1,000`), stat metrics | `text-3xl sm:text-4xl lg:text-5xl` | `font-bold` (700) | `tracking-tight` | `text-dv-text` |
| **L5: Section Kickers / Labels** | Section overlines | `text-xs sm:text-sm` | `font-medium` (500) | `tracking-wide` | `text-dv-muted` (accent reserved) |
| **L6: Lead Paragraphs** | Hero narrative & section intro leads | `text-base sm:text-lg lg:text-xl` | `font-normal` (400) | `leading-relaxed` | `text-dv-lead` |
| **L7: Interactive & Navigation** | Nav links, buttons, CTA text, accordion triggers | `text-sm sm:text-base` / `text-base sm:text-lg` | `font-medium` (500) | `tracking-normal` / muted → `text-dv-text` on hover | `text-dv-text` (muted at rest) |
| **L8: Badges, Pills & Numbers** | Tech pills, step numbers (`01`), service codes | `text-xs sm:text-sm` or `text-base sm:text-lg` | `font-medium` (500) | `tracking-normal` / `tracking-wide` | `text-dv-text` / `text-dv-muted`; deliverable badges invert to `bg-dv-text` / `text-dv-bg` |
| **L9: Checklist Items** | Features list in pricing & service cards | `text-sm sm:text-base` | `font-normal sm:font-medium` (400/500) | `leading-relaxed tracking-normal` | `text-dv-text` |
| **L10: Supporting Body Copy** | Secondary paragraphs (FAQ answers, project notes, metadata) | `text-sm sm:text-base` | `font-normal` (400) | `leading-relaxed tracking-normal` | `text-dv-muted` |
| **L11: Micro-copy & Notes** | Subtitles, footnotes, legal disclaimer | `text-xs sm:text-sm` | `font-medium` (500) | `tracking-wide` | `text-dv-muted` / `text-dv-text` |

> **Card title inversion is intentional.** Feature cards put a quiet `text-base` `text-dv-muted` label above a louder `text-base sm:text-lg` `text-dv-text` statement. The label names the topic; the statement carries the message. Never "correct" this by promoting the label to a bigger, bolder title. Named-entity cards and stages (Work projects, Pricing tiers, Process stages) are the exception: there the name is the content, so it keeps a `text-xl sm:text-2xl font-medium` title.

> **Crucial Rule**: Use standard Tailwind classes only with no arbitrary pixel font sizes. Mona Sans requires `font-normal` (400) on display titles (H1), `font-normal` (400) on centered section headings (H2), `font-medium` (500) only on named card and stage titles (Work projects, Pricing tiers, Process stages, matching GitHub Primer Brand `Heading--6` weight 480), never on feature-card labels, and clean `font-normal` (400) on body descriptions. Avoid whole-word uppercase shout-styling on section headers. Section headings must be centered, direct, and sound like a natural sentence or descriptive clause that clearly clarifies the section's purpose (e.g., *'Services we provide to build and scale your product'*, *'How we scope, estimate, and price your project'*) without dramatic multi-part structures (no eyebrows/kickers, subtitles, or verbose marketing slop).

### Card anatomy
- **Hero showcase stage** (Hero): split 12-column editorial top (left-aligned display H1 on the left; positioning copy + primary/secondary CTAs on the right, zero eyebrow pills), paired with a full-width accessible 4-tab discipline showcase (`Websites`, `Custom software`, `Games`, `AI workflows`) with crisp obsidian active indicators and real product previews (or 3 concise obsidian principle cards for AI workflows).
- **Services bento grid** (Services): asymmetric 12-column bento grid (`7/5` and `5/7`) with zero wireframe SVGs, zero eyebrow pills, and zero fake telemetry. Each card carries a crisp neutral icon tile (`bg-dv-surface text-dv-text`), real product imagery framed cleanly (`border border-dv-border`), and an obsidian featured card for AI-driven engineering.
- **Editorial standards & tech rail** (Approach): sticky 5-column left intro paired with a 7-column hairline-divided standards list with neutral icon chips (`bg-dv-surface text-dv-text`), followed by a compact 6-column tech stack rail.
- **Pipeline rail** (Process): clean left-aligned heading followed by a 4-column horizontal pipeline rail (`01`–`04`) with a hairline desktop track connecting neutral stage nodes (`bg-dv-surface text-dv-text`) above compact bordered cards with bottom deliverable footers.
- **Asymmetric studio split** (Studio): split editorial header directly on the page canvas above a 12-column split: a 7-column landscape photo card (`engineering-workspace.jpg`, clean image with zero overlay or caption bar) paired with a 5-column hairline-divided 3-pillar stack (`Engineer-led`, `Collaborative`, `Long-term minded`) and CTA footer.
- **Centered closing CTA** (Contact): open pure-white full-bleed section (`bg-dv-bg`) with a centered squircle `BrandLogo` badge (`size-16 rounded-2xl border border-dv-border shadow-sm`), centered display headline + subtitle, `Email us` / `Chat on WhatsApp` pill buttons, and subtle floating abstract geometric shapes in the `xl:` outer margins.
- **FAQ accordion** (FAQ): centered `max-w-3xl` single-column layout featuring a centered title and short description above a borderless hairline-divided exclusive accordion (`border-t` and `border-b` with `border-dv-surface-border` on `#f5f6f9` band, `border-dv-border` on white ground) and bare morphing `+` / `−` toggles (`bg-current` bars rotating to minus when open).
- **Compact obsidian footer** (Footer): grounded dark bookend (`bg-dv-featured-bg text-dv-featured-text`) with inverse white logo + 1-line tagline + inverse copyable email (`contact@develeven.net`) below the description, 3 sentence-case sitemap columns, and a bottom utility bar with social circles and inverse language switcher.
- **Feature card** (Engagement, Service Capabilities): `size-10 rounded-lg bg-dv-surface text-dv-text` icon chip, then a muted `text-base` label and a `text-base sm:text-lg` primary statement. Dividers, metadata and CTAs stay at the bottom of the card.
- **Project card** (Work): card-free three-column editorial grid (`dv-work-grid grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-stretch`) laid directly on the `#ffffff` page background with subtle `1px` centered `--dv-border` vertical dividers between columns on desktop (horizontal between stacked items on mobile). Anatomy: standalone `relative w-full aspect-16/10 bg-dv-surface border border-dv-border rounded-2xl overflow-hidden` image thumbnail on top, followed by `mt-6` copy with a short one-line `text-xl sm:text-2xl font-normal` project description (no one-word project title), `mt-4` plain-text category labels (`gap-x-4 text-sm text-dv-muted`, zero badges or separators), and a `mt-2` stretched `"View project"` + `ChevronRightIcon` link. Keep the copy off the screenshot.
- **Named card** (Pricing tiers & comparison): Borderless utility row (`Project plans`, fee note, and right-aligned `CurrencySwitcher`) above 4 separated `rounded-2xl bg-dv-bg border` pricing cards in a responsive CSS `subgrid` matrix (`Starter`, `Business`, `Store`, `Custom`) that stacks 1 column below `768px`, 2x2 from `768px` to `1279px`, and 4 aligned columns with `1.25rem` gaps at `>= 1280px`. Standard cards use `border-dv-border`; the featured `Business` card stands out with `border-dv-accent ring-1 ring-inset ring-dv-accent` (matching the `Popular` tag `text-dv-accent`) and the sole solid obsidian primary CTA (`bg-dv-btn-primary-bg`), while `Starter`, `Store`, and `Custom` (price-free with a contact CTA covering custom software, game development, and app development) use tonal `bg-dv-control` pills. Each card follows the `Title (+ optional Popular badge) -> Optional Price -> Description -> Full-width pill CTA -> Bare checkmark list -> Hairline-divided timeline footer` track order. Paired below with a compact `@container`-responsive hairline comparison `<table>` (`PricingComparison`).
- **Segmented control** (Currency switcher): `bg-dv-control` pill track (`role="radiogroup"`) with a sliding `bg-dv-btn-primary-bg` thumb (`text-dv-btn-primary-text` active label), `role="radio"` buttons with roving `tabIndex` and arrow-key support, no border, and no icons.

---

## 3. Layout & Viewport Width Standards

### Full-Bleed Two-Tier Layout Pattern
Every section must follow this two-tier container structure:
```tsx
{/* 1. Outer Viewport Container: stretches 100vw, full-bleed background */}
<section className="w-full bg-dv-bg">
  {/* 2. Inner Content Wrapper: standard Tailwind max-width with generous padding */}
  <div className="w-full max-w-8xl mx-auto px-6 sm:px-8 lg:px-16 py-20 lg:py-24">
    {/* Page content */}
  </div>
</section>
```

- **No Hard Caps on Outer Containers**: Never apply `max-w-[...]` to the outer `<section>` or background wrapper. The ground (`#ffffff`) and any full-bleed media must extend edge-to-edge without cutoff on ultrawide monitors.
- **No Top/Bottom Section Borders**: Sections must never use `border-t`, `border-b`, `border-y`, or outline rules. Separate adjacent sections through whitespace alone; never alternate section backgrounds. Borders remain allowed for internal dividers inside cards, lists, and content blocks, and for the fixed header and footer chrome.
- **Inner Content Container**: Use standard Tailwind `max-w-8xl` (1440px / 90rem, configured via `--container-8xl: 90rem` in `@theme`), providing the ideal modern desktop middleground between 1280px and 1536px, centered with `mx-auto` and `px-6 sm:px-8 lg:px-16`.
- **Fluid & Responsive Layouts**: Use fluid grids (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3/4`) and flex layouts. Never use hardcoded pixel widths (`w-[760px]`, `w-[380px]`) that break mobile viewports or create horizontal scrollbars.

---

## 4. Iconography Standards

- **Centralized Wrapper**: All icons are imported from and encapsulated in `src/components/ui/Icons.tsx` using `lucide-react`.
- **Aesthetic Parameters**:
  - `strokeWidth={1.5}` as default for all feature and section icons.
  - Icon color: Neutral high contrast (`bg-dv-surface text-dv-text` / `currentColor`). Never use pastel tinted icon boxes or colored badge pills on UI chrome; color comes naturally from real product imagery, tech logos, and the brand mark.
  - Hover states: Clean `text-dv-text` / `text-dv-muted` transitions with no accent hover colors on text or icons.
- **Every Clickable / Button Gets An Appropriate Icon**:
  - Interactive arrows (`ArrowIcon.tsx` / `ArrowUpRight`) for buttons, links, and cards.
  - Interactive hover translations: `transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5`.
  - Icon mapping match:
    - Web Dev: `Layout`
    - Maintenance: `Wrench`
    - Custom Software: `CodeXml` / `Braces`
    - Game Dev: `Gamepad2`
    - Infrastructure: `Network`
    - Quality Inspection: `ScanLine`
    - Resilience: `ShieldCheck`
    - Foundation: `GitBranch`
    - Project Engagement: `Rocket`
    - Partnership Engagement: `Handshake`
    - Engineer-led Studio: `Terminal`
    - Collaborative Studio: `Users`
    - Long-term minded Studio: `TrendingUp`
    - Checklists: `Check` with `strokeWidth={2.0}`

---

## 5. Color, Surface & Interaction Standards

### Neutral Chrome + Crisp Tech Spectrum (Option B)
DevEleven uses a crisp neutral structural canvas (**Pure White + Obsidian Charcoal**) paired with a harmonized multi-accent palette (**Indigo, Emerald, Amber, Violet, Cyan**). Because the ground, cards, controls, and primary CTAs are completely neutral, multiple category colors coexist naturally across sections, badges, UI readouts, and project previews without clashing:

| Step | Role | Token | Value | Applied to |
| :--- | :--- | :--- | :--- | :--- |
| **Ground** | Page + standard sections | `--color-dv-bg` | `#ffffff` | `<body>`, standard `<section>` backgrounds, and inner UI frames |
| **Card** | Standard content cards | `--color-dv-card` | `#f7f8fa` | Services, Work, Studio, Process, Pricing cards (paired with `border border-dv-border`) |
| **Control** | Neutral pills sitting on the ground: secondary buttons, language trigger, nav toggle | `--color-dv-control` | `#f1f3f6` | Interactive controls outside cards |
| **Control hover** | Hover / pressed state of a control | `--color-dv-control-hover` | `#e5e8ee` | Control hover states |
| **Inset** | Chips & secondary CTAs inside a card: icon tiles, tags, inner pills | `--color-dv-surface` | `#eef0f4` | Chips, toggles, CTAs and inner surfaces inside cards |
| **Inset hover** | Hover / pressed state of an inset | `--color-dv-surface-hover` | `#e2e5ec` | Interactive inset states |
| **Band / Raised card** | Single tinted FAQ band + raised cards / floating overlays | `--color-dv-band` / `--color-dv-band-card` | `#f5f6f9` / `#ffffff` | FAQ band sections and floating menus |

Internal dividers and card hairlines use `--color-dv-border` (`#e6e8ee`); strong dividers and process connectors use `--color-dv-surface-border` (`#d5d9e2`).

### Hard rules
- **Neutral structural chrome.** Primary buttons, featured cards, and closing CTA banners use obsidian charcoal (`#111318`) with crisp white text (`#ffffff`), leaving the color spectrum free for disciplines, status pills, and real product imagery.
- **No opacity-based surface hovers.** Hover states never use opacity (`hover:bg-dv-card/80` is forbidden).
- **Only interactive elements hover.** Static cards and content blocks have no hover background.
- **State changes animate.** Every interactive state change uses `transition-colors duration-200`. Never leave a hover, focus or pressed state instantaneous, and never use a duration other than 200ms for colour transitions.
- **Hairline borders on cards, popovers, and inputs.** Standard `bg-dv-card` containers, floating popovers (`bg-dv-band-card`), and inset media frames carry a crisp 1px hairline (`border border-dv-border`). Text inputs carry `border border-dv-input-border` (`#cfd4de`) and darken to `border-dv-text` on focus. Buttons, pills, icon chips, and CTAs stay borderless; never use pastel tinted icon boxes or colored category badge pills on UI chrome.
- **Shadows reserved for floating overlays.** Cards rely on contrast step + 1px hairline border; shadows are reserved for floating overlays (dropdowns, popovers).
- **At most one tinted band per page.** Sections are separated by whitespace (`py-20 lg:py-24`), with at most one `bg-dv-band` (`#f5f6f9`) section per page.
- **Obsidian featured surfaces.** Featured surfaces (Pricing featured tier, Services AI bento card, Hero AI workflow console) use `bg-dv-featured-bg` (`#111318`) with `#ffffff` text and light buttons (`bg-dv-cta-btn-bg text-dv-cta-btn-text hover:bg-dv-cta-btn-hover`). The closing Contact CTA uses an open, centered pure-white layout (`bg-dv-bg`) above the obsidian footer.
- **Extensible multi-accent tokens.** Calibrated 4-step hue tokens (`--dv-{indigo,emerald,amber,violet,cyan}-{soft,border,accent,ink}`) remain available in `globals.css` for intentional standalone accents, while UI chrome (icon tiles, category labels, tabs) stays crisp neutral so real product imagery and media supply color naturally without clutter.

### Rhythm from structure, not color
Do not add a background band to fix a flat page. Create rhythm with composition instead:
- Vary section density: split hero + tabbed stage, asymmetric 12-column bento grid, sticky editorial standards list, and 3-column work showcase.
- Let the L1 → L2 → L3 type scale do the separating work.

### Design Tokens
Defined in `src/app/globals.css`. Changing a hue happens only in `globals.css`, never in components:
- **Ground**: `--color-dv-bg: #ffffff` (`bg-dv-bg`)
- **Card**: `--color-dv-card: #f7f8fa` (`bg-dv-card`)
- **Control**: `--color-dv-control: #f1f3f6` (`bg-dv-control`), hover `--color-dv-control-hover: #e5e8ee` (`hover:bg-dv-control-hover`)
- **Inset**: `--color-dv-surface: #eef0f4` (`bg-dv-surface`), hover `--color-dv-surface-hover: #e2e5ec` (`hover:bg-dv-surface-hover`)
- **Input Border**: `--color-dv-input-border: #cfd4de` (`border-dv-input-border`)
- **Dividers & Card Hairlines**: `--color-dv-border: #e6e8ee`; strong: `--color-dv-surface-border: #d5d9e2`
- **Primary Text**: `--color-dv-text: #111318` (`text-dv-text`)
- **Muted Text**: `--color-dv-muted: #5c6373` (`text-dv-muted`)
- **Lead Text**: `--color-dv-lead: #3f4552` (`text-dv-lead`)
- **Tinted Band & Raised Cards**: `--color-dv-band: #f5f6f9` (`bg-dv-band`), `--color-dv-band-card: #ffffff` (`bg-dv-band-card`)
- **Featured Surface**: `--color-dv-featured-bg: #111318`, surface `#1d212b`, text `#ffffff`, ink `#a3abb9`, line `#2a2f3d`, CTA hover `#eceff4`
- **Brand Accent**: `--color-dv-accent: #2563eb` (`bg-dv-accent` / `text-dv-accent`), hover `--color-dv-accent-hover: #1d4ed8`, subtle `--color-dv-accent-subtle: #eff4ff`, ink `--color-dv-accent-ink: #bfdbfe`, line `--color-dv-accent-line: #2d3342`
- **Multi-Accent Families**: `--color-dv-indigo-{soft,border,accent,ink}`, `--color-dv-emerald-{soft,border,accent,ink}`, `--color-dv-amber-{soft,border,accent,ink}`, `--color-dv-violet-{soft,border,accent,ink}`, `--color-dv-cyan-{soft,border,accent,ink}`
- **Primary Buttons**: `--dv-btn-primary-bg: #111318`, text `#ffffff`, hover `#262b36` (`bg-dv-btn-primary-bg`, `text-dv-btn-primary-text`, `hover:bg-dv-btn-primary-hover`)
- **Secondary Buttons**: solid control fill, borderless: `bg-dv-control hover:bg-dv-control-hover text-dv-text`.
- **Closing CTA Banner**: `--color-dv-cta-bg: #111318`, text `#ffffff`, button `#ffffff` / `#111318`, hover `#eceff4`

### Corner Radius Standards
- **Buttons & Interactive CTAs**: Use `rounded-full` (pill style). All clickable buttons, action triggers, and primary/secondary CTA links across the site use `rounded-full`. Section buttons are slim, arrowless pills (`h-10 px-5 text-sm font-medium`), while navbar navlinks and buttons share compact pill padding (`h-9 px-4 py-2`).
- **Cards & Media Boxes**: Use `rounded-2xl` (16px / 1rem). All cards across the site must follow this increased roundness standard for a modern, softer container silhouette while maintaining structural clarity. Avoid sharp corners (`rounded-none`, `rounded-sm`) or full pill shapes on content cards.
- **Badges, Tags & Tech Pills**: Use `rounded-md` (6px) or `rounded-lg` (8px).
- **Circular Indicators**: Status dots use `rounded-full`.

---

## 6. Navbar & Navigation UX

- **Borderless Two-Cluster Desktop Layout**: Compact `h-14` (`56px`) fixed header aligned to `max-w-8xl px-6 sm:px-8 lg:px-16`, zero bottom border. Brand lockup (`20px` mark + `text-base font-medium tracking-tight` wordmark) and left-aligned `<nav>` share a cluster (`gap-8 xl:gap-9`), while `LanguageSwitcher size="sm"` and the primary CTA sit right-aligned (`gap-2`). All desktop navlinks, the `Services` trigger, `LanguageSwitcher`, and the primary CTA share identical `h-9 px-4 py-2` rounded-full pill metrics (`text-sm font-medium leading-none`). The Services popover matches `LanguageSwitcher` (`w-60`, `rounded-2xl shadow-lg p-1.5`, `rounded-lg` items, `bg-dv-control` hover/active shades, bare inline `16px` icons, no trailing arrows) and sentence-case labels.
- **Persistent Fixed Header**:
  - Stays fixed and always visible at the top of the viewport on scroll (no auto-hide).
  - Background: `bg-dv-bg/80 backdrop-blur-md` (subtle frosted blur on scroll), solid `bg-dv-bg` when the mobile menu drawer is open, with no bottom border.
- **Mobile Menu Drawer**:
  - Full-featured borderless mobile drawer on `<lg` screens (`fixed inset-x-0 top-14 bottom-0 bg-dv-bg`).
  - Automatic body scroll lock (`overflow: hidden`) when open.
  - Automatic close on route navigation (`usePathname`), Escape key, or link click.
  - Touch targets minimum 44px with accessible padding.

---

## 7. Page Metadata & Unique Titles Standard

- **Unique Title Per Page**: Every page route must export an explicit and unique `<title>` in its `metadata`. No two pages may share the same title or rely on untitled defaults.
- **Title Structure**:
  - Home: `DevEleven - Independent Engineering Studio`
  - Interior pages: `<Page Name> - DevEleven` (e.g., `Pricing - DevEleven`).
  - Always use a standard hyphen with spaces (` - `), never an em-dash (`—`).
- **Layout Template**: In `src/app/layout.tsx`, define:
  ```ts
  export const metadata: Metadata = {
    title: {
      default: "DevEleven - Independent Engineering Studio",
      template: "%s - DevEleven",
    },
    ...
  };
  ```

---

## 8. Code Quality & Build Checks

Always verify these commands before concluding any task:
1. `npx tsc --noEmit` - must pass with 0 errors.
2. `grep -rn "font-mono" src/components/` - must return 0 results.
3. `grep -rn "text-\[[0-9]*px\]" src/` - must return 0 results.
4. `grep -rn "—" src/` - must return 0 results (strictly enforcing no em-dashes).
5. Verify every page route exports a unique title in its metadata.
6. Test HTTP 200 on all routes: `curl -I http://localhost:3000/` and `curl -I http://localhost:3000/pricing`.
7. `grep -rn "hover:bg-dv-card/\|bg-dv-surface/" src/` - must return 0 results (no opacity-based surface hovers).
8. `grep -rn "border border-" src/components/` - confirm only cards, popovers, hairline insets, and inputs use `border border-dv-*` (never bordered buttons, icon chips, or badge pills).
9. `grep -rn "tabular-nums\|tnum" src/` - must return 0 results (no monospaced figures).

