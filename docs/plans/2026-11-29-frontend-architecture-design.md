# Araa Soft — Frontend Architecture & Theming Draft

**Status:** Draft for review · **Date:** 2026-11-29 · **Scope:** Frontend only (`src/`, `public/`, config, scripts)
**Supersedes nothing.** `design.md` at the repo root remains the design-intent doc; this file documents *how the code actually works today*.

---

## 1. Problem statement

The site has grown quickly through incremental changes (git history shows font/colour/logo swaps, copy rewrites, cursor additions, form work). There is no written map of the frontend: how routes compose, where the client/server boundary sits, how the token system is layered, which components are live vs. dead, and where the patterns are duplicated. This document is that map — the reference to read before touching frontend code.

---

## 2. What the project is

A single-brand **marketing website for "Araa Soft"** (araasoft.com), an agency selling three services to trades/contractor businesses: custom-coded websites, Google local / AI SEO, and AI chat + lead-automation.

| Fact | Value |
|---|---|
| Framework | Next.js `16.2.12`, App Router |
| React | `19.2.4`, React Compiler enabled (`next.config.mjs`) |
| Language | JavaScript/JSX only — **no TypeScript**, no `tsconfig` |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`), no `tailwind.config.js` (CSS-first config) |
| Routes | 4: `/`, `/services`, `/about`, `/contact-us` |
| Data/back-end | None. No API routes, no DB, no CMS. All copy is hardcoded in components. Only `src/data/faqsData.js` is extracted. |
| Forms | Client-side `fetch` → **Formspree** (2 endpoints for the booking form, 1 for newsletter), plus `freeipapi.com` for IP-based location autofill |
| Analytics | Google Analytics (gtag, `NEXT_PUBLIC_GA_ID`), Microsoft Clarity (inline script in `layout.js`), Vercel Analytics, plus a hand-rolled `trackEvent()` wrapper |
| Size | ~4,571 lines across 43 source files |

Deployment target is Vercel (`@vercel/analytics`, `metadataBase: https://araasoft.com`).

### Route map

| Route | File | Sections rendered (in order) |
|---|---|---|
| `/` | `src/app/page.js` | `TargetCursor`, `HomeInteractionTracker`, `HomeClientWrapper` → `Hero`, `ServicesOverview`, `ProblemStatement`, `ProcessSteps`, `ImpactStats`, `BrandsMarquee`, `Faq`, `ContactCta`, FAQ JSON-LD |
| `/services` | `src/app/services/page.js` | page hero → `ServicesOverview`, `WhoWeHelp`, `ImpactStats`, `ContactCta`, `Faq` |
| `/about` | `src/app/about/page.js` | about hero + 3 principle cards → `ImpactStats`, Terms & Policies (`#terms`, `AboutPolicies` accordions), `Faq`, `ContactCta` |
| `/contact-us` | `src/app/contact-us/page.js` | page hero → `SocialLinks` + `BookMeetingForm` (12-col grid), `Consultation` tabs, `Faq` |

Commented-out but imported on the homepage: `AffiliationCarousel`, `WhoWeHelp`, `FoundersSection`.
Also present: `robots.js`, `sitemap.js` (static 4-URL list), root `metadata` with OG/Twitter/verification/icons.

---

## 3. Directory layout

```
src/
  app/                    routes, root layout, globals.css, robots, sitemap
  components/
    layout/               Navbar, Footer            (global shell)
    home/                 Hero, ProblemStatement, BrandsMarquee, WhoWeHelp,
                          FoundersSection, AffiliationCarousel, LoadingScreen,
                          HomeClientWrapper, Awards
    common/               Faq, ContactCta, ImpactStats, ServicesOverview,
                          Newsletter, TestimonialsSection, CaseStudiesSection,
                          StackedCard, TargetCursor, TrackedLink
    process/              ProcessSteps
    about/                AboutPolicies
    contact/              BookMeetingForm, Consultation, SocialLinks
    analytics/            HomeInteractionTracker
    seo/                  SchemaMarkup
    ui/                   button.jsx   (shadcn/react-aria, currently unused)
  lib/                    utils.js (cn), analytics.js (trackEvent), navState.js
  data/                   faqsData.js
  fonts/                  SmoochSans-Variable, SpaceMono-Regular/Bold, Dune_Rise.otf/ttf
public/                   image.png (logo), hero.mp4, hero_mobile.mp4,
                          svgs/ (57 unDraw illustrations), home-cto/pic3.jpg, founders/
```

The folder split is meaningful: **`common/` = reused on ≥2 routes**, `home/` = homepage-specific, domain folders (`contact/`, `about/`, `process/`) group a page's parts. `components/TargetCursor.jsx` (repo root of `components/`) is a **dead duplicate** of `common/TargetCursor.jsx` — only the `common/` one is imported.

---

## 4. Rendering model (server vs client)

Server Components by default; `'use client'` is opted into per component, not per route.

**Server:** `app/layout.js`, `app/page.js`, `services/page.js`, `about/page.js`, `contact-us/page.js`, `ServicesOverview`, `ImpactStats`, `SchemaMarkup`, `TrackedLink` (no — this is client).

**Client (`'use client'`):** `Navbar`, `Footer`, `Hero`, `ProblemStatement`, `ProcessSteps`, `BrandsMarquee`, `WhoWeHelp`, `LoadingScreen`, `HomeClientWrapper`, `Faq`, `ContactCta`, `Newsletter`, `TargetCursor`, `BookMeetingForm`, `Consultation`, `SocialLinks`, `AboutPolicies`, `HomeInteractionTracker`, `TrackedLink`, `ui/button`.

Consequences worth knowing:

- Pages stay server-rendered (good for metadata), but the whole homepage body sits inside `HomeClientWrapper` (a client component), so the homepage HTML still streams as RSC payload → client boundary.
- `metadata` is exported per page (server-side) and duplicated verbatim (OG + Twitter blocks repeat the same long title in three pages). Root metadata carries the template `"Araa Soft | … / %s"`.
- Icons follow a subtle rule: interactive/client components import from `@phosphor-icons/react`; server components import from `@phosphor-icons/react/dist/ssr` (`ServicesOverview`, `about/page.js`).
- `lucide-react` and `react-aria-components` are installed; only `button.jsx` uses react-aria, and nothing uses lucide.

---

## 5. Theming — how it actually works

### 5.1 One hard-coded dark theme, no switcher

There is **no light mode, no theme toggle, no `data-theme` attribute, no `prefers-color-scheme` handling, no dark-mode class strategy.** `next-themes` is not installed. `src/components/ui/ThemeSwitch.jsx` exists as a **0-byte file** and is imported nowhere. Only 4 `dark:` utilities exist, all inside the shadcn `button.jsx` variants.

So "theming" here means **one token palette applied globally**, not user-switchable themes.

### 5.2 The token pipeline (three layers)

```
Layer 1  raw values          :root { --base-a:#000; --primary-color:#ABF993; … }
Layer 2  Tailwind exposure   @theme inline { --color-base-a: var(--base-a); … }
Layer 3  utilities           bg-base-a, text-text-content, border-base-c, …
```

Because `@theme inline` is used, the `--color-*` entries are *aliases* — utilities resolve to the `:root` variable at runtime, so changing `:root` re-themes everything at once (this is what makes a future theme swap cheap).

**Canonical palette** (`src/app/globals.css`, `:root`):

| Raw var | Value | Exposed as | Typical use |
|---|---|---|---|
| `--base-a` | `#000000` | `bg-base-a` | page background |
| `--base-b` | `#1a1a1a` | `bg-base-b` | cards, panels |
| `--base-c` | `#333333` | `border-base-c` | borders, muted fills |
| `--text-content` | `#eeeeee` | `text-text-content` | body text |
| `--primary-color` | `#ABF993` | `bg-primary-color`, `text-primary-color` | CTA fill, accent |
| `--secondary-color` | `#ABF993` | `text-secondary-color` | **identical to primary** |
| `--special-text` | `#86efac` | `text-special-text` | accent foreground |
| `--destructive` | `#ef4444` | `text-destructive` | errors |
| `--radius` | `0.45rem` | `rounded-sm…4xl` (× 0.6…2.6) | derived radius scale |

### 5.3 The legacy alias layer — a real trap

To avoid rewriting old markup, `@theme inline` also maps **old, misleadingly-named** tokens:

| Legacy class | Resolves to | Reality |
|---|---|---|
| `bg-base-1a` | `--base-a` (black) | page bg |
| `bg-base-2a` | `--base-b` | card bg |
| `bg-base-3a` | `--base-c` | border/muted |
| `bg-primary-a` | `--primary-color` | accent |
| `text-text-white` | `--base-a` → **black** | "white" text is black |
| `text-text-black` | `--text-content` → **#eee** | "black" text is near-white |

`layout.js` sets the body with `bg-base-1a text-text-black` — i.e. the inverted pair. There are **154 usages** of this legacy vocabulary across components (concentrated in `CaseStudiesSection`, `SocialLinks`, `layout.js`). Anyone reading `text-text-white` will assume white and get black. This layer should be treated as deprecated debt, not as a second palette.

### 5.4 shadcn + DaisyUI are both bolted on, and mostly inert

- `@plugin "daisyui"` is loaded with **no theme block and no `data-theme`**, and the `:root` block sets DaisyUI **v4** variable names (`--b1`, `--b2`, `--b3`, `--bc`, `--p`, `--pc`, `--s`, `--sc`, `--su`). DaisyUI 5 expects `--color-base-100`-style names, so these mappings do nothing. **Zero DaisyUI component classes** (`btn`, `card`, `badge`, `navbar`, `drawer`, …) are used anywhere. DaisyUI is installed weight only.
- shadcn variables *are* mapped (`--background`, `--foreground`, `--primary`, `--card`, `--border`, `--ring`, …) onto the brand tokens, and imported via `@import "shadcn/tailwind.css"`. But the only shadcn component in the repo is `ui/button.jsx`, which **no page imports**. So shadcn contributes base-layer resets (`* { border-border }`, focus ring) more than components.
- `components.json` declares style `aria-nova`, `iconLibrary: phosphor`, `tsx: false`, and registries for **MagicUI** and **ReactBits** — signalling intent to pull in animation components that aren't present yet.

**Net:** the design system that actually renders is "custom `base-a/b/c` + `primary-color` + `text-content` utilities". Everything else is scaffolding.

### 5.5 Typography — loaded, mapped, and misnamed

`layout.js` registers two `next/font/local` faces:

```js
spaceMono  ← "../fonts/SmoochSans-VariableFont_wght.ttf"  variable: "--font-space-mono"
smoochSans ← "../fonts/SpaceMono-Regular.ttf"             variable: "--font-smooch"
```

The variable names are **swapped relative to the files they load** (a known bug noted in `design.md`). The `@theme inline` layer then builds on that swap:

| Utility | Resolves to | Actual typeface |
|---|---|---|
| `font-heading` | `--font-space-mono` | **Smooch Sans** (condensed humanist) |
| `font-sans` | `--font-space-mono` | **Smooch Sans** |
| `font-mono` | `--font-smooch` | **Space Mono** |
| `font-button` | `--font-space-mono` | Smooch Sans |
| `font-smooch` (raw var class) | `--font-smooch` | **Space Mono** |

So the *rendered* result is sensible even though the names lie: **headings = Smooch Sans**, **body/code-feel = Space Mono**. The base layer enforces it:

```css
body, div, p { @apply font-smooch }   /* Space Mono on every div and p */
h1…h6        { @apply font-heading font-bold }
button, a, [role=button], input[type=button…] { @apply font-button }
html         { @apply font-sans scroll-smooth }  /* plus scroll-padding-top: 5.5rem */
```

Notes:
- Space Mono is applied to **every `div` and `p`**, including long-form paragraphs — a readability risk on small screens that is currently compensated with `text-base`/`text-sm`.
- `SpaceMono-Bold.ttf` sits in `src/fonts/` but is never registered (only Regular). `Dune_Rise.otf/ttf` are also unregistered — dead assets left from an earlier direction.
- No custom type scale exists; headings use ad-hoc responsive stacks (`text-3xl sm:text-5xl`, `text-5xl sm:6xl md:7xl lg:8xl`).
- `ServicesOverview` opts out with an explicit `font-smooch` utility class instead of relying on inheritance.

### 5.6 Other global styling

- Scrollbars restyled for WebKit (`--primary-color` thumb, hover `#0ea778` — a *third* green, not a token) and Firefox (`scrollbar-color`).
- `selection:bg-primary-a selection:text-text-white` on `<body>` (note: via legacy inverted tokens → black text on green).
- View-transition pseudo-elements are explicitly disabled (`animation: none`).
- `html { scroll-behavior: smooth; scroll-padding-top: 5.5rem }` compensates for the fixed navbar when hash links land on sections.

### 5.7 Theming of illustration assets is a build script, not runtime CSS

All 57 `public/svgs/*.svg` are unDraw illustrations with **baked-in hex colours**. `scripts/update-svg-colors.js` (`npm run update-svgs`) rewrites a hardcoded list of legacy accent hexes (`#f7fd04`, `#00FFAB`, `#F97316`, `#FF8400`, `#6C63FF`, `#14C38E`, `#090814`, …) to `#ABF993`. So **changing the accent colour requires re-running the script and committing 57 SVGs** — it cannot follow a runtime theme switch.

### 5.8 Two greens in circulation

The primary token is `#ABF993` (pale lime). But the scroll-path SVGs (`ProblemStatement`, `ProcessSteps`), the TargetCursor dot animation, and `hero`'s inline styles use **`#14C38E`** (emerald) hardcoded — including in `page.js` (`cursorColor="#14C38E"`) and `rgba(20,195,142,…)` shadows in `ProblemStatement`/`ProcessSteps`. The `--- special-text` `#86efac` and scrollbar hover `#0ea778` add two more. Four greens, one of them tokenised.

---

## 6. Component architecture

### 6.1 The section pattern

Every page section is a **self-contained, full-bleed `<section>`** that owns its own layout:

```jsx
<section id="…" className="relative w-full bg-black z-10">
  <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"> … </div>
</section>
```

There is **no `Section` wrapper, no layout primitive, no spacing scale**. `py-24` / `max-w-7xl` / `bg-black` are re-typed per component (also `max-w-5xl`, `max-w-3xl`, `max-w-screen`, and one nonexistent `max-screen` in `Hero`). Section IDs (`#services`, `#problem`, `#process`, `#faq`, `#contact-cta`, `#footer`, `#newsletter`) are the anchor targets used by Navbar/Footer hash logic.

### 6.2 Data lives inside components

Each section declares its content as a local `const` array at module or component scope:
`services[]` (ServicesOverview), `problems[]` (ProblemStatement), `steps[]` (ProcessSteps), `impactTiles[]` (ImpactStats), `socials[]` (Footer & SocialLinks, separately), `navLinks`/`sitemapLinks`/`otherLinks` (Navbar/Footer), `policies[]` (AboutPolicies), `testimonials[]`, `projects[]`, `niches[]`, `aiTools[]`/`techStack[]`.
Only FAQs are centralised (`src/data/faqsData.js`, consumed by `Faq` and the homepage JSON-LD). Copy edits therefore mean editing the component that renders them.

### 6.3 The duplicated scroll-progress animation

`ProblemStatement` and `ProcessSteps` implement the same effect twice, near-identically:

1. A scroll listener (`requestAnimationFrame`-throttled, passive) on each item computes `progress` from `getBoundingClientRect()` between 88% and ~40% of the viewport height.
2. Headline and body are **split into words**; each word gets inline `style={{ color, opacity, textShadow }}` based on progress and its index (a "text reveals as you scroll" effect).
3. The illustration beside it fades/scales in with the same progress.
4. A container-level listener drives a **central dotted SVG path** revealed by an SVG `<mask>` whose white stroke uses `strokeDashoffset` (with `pathLength`), plus a `feGaussianBlur` glow filter.

All of this is inline JS state + inline styles — no GSAP, no Framer Motion, no shared hook. Each `FlowingProblemItem`/`FlowingProcessStep` registers its own `scroll` + `resize` listener (3–4 listeners per section on top of the container's).

### 6.4 Motion inventory

| Effect | Tech | Where |
|---|---|---|
| Magnetic custom cursor, colour-cycling dot, hover-target expansion | **GSAP** (`quickSetter`, `quickTo`, `gsap.ticker`, portal) | `common/TargetCursor.jsx` |
| Scroll deck (sticky section scaling to 0.85 / opacity 0.4) | **Framer Motion** (`useScroll`, `useTransform`) | `common/StackedCard.jsx` — **unused** |
| Word-by-word scroll reveal + SVG path mask | hand-written rAF + state | `ProblemStatement`, `ProcessSteps` |
| First-visit loading screen + page scale-in | CSS transitions + timers | `LoadingScreen` + `HomeClientWrapper` |
| Hover/marquee motion | CSS (`hover:scale-*`, keyframes/inline styles) | everywhere |

### 6.5 Custom cursor

`TargetCursor` renders via `createPortal` to `document.body`, is skipped on ≤768px/touch, and hides the real cursor by injecting `* { cursor: none !important }`. It detects the hovered element via `.closest('.cursor-target, input, textarea, a, button')`, then either (a) morphs the circle to the element's box for links, or (b) applies a 15% magnetic pull toward the element centre. Components opt in by adding the `cursor-target` class (used in Navbar, Hero, Faq, Footer, etc.). Props passed from `page.js`: `spinDuration`, `hideDefaultCursor`, `parallaxOn`, `cursorColor="#14C38E"` — but the `common/` implementation only reads `targetSelector` and `hideDefaultCursor`, so **three of the four props are ignored**.

### 6.6 Entry experience

`HomeClientWrapper` (client) decides once per browser-session whether to show the intro, using `src/lib/navState.js` — a **module-level boolean** (resets on hard reload, persists across client-side route changes). `LoadingScreen` covers the page in `bg-primary-color`, animates a progress bar to 100% in ~1.5s, slides up with rounded corners, and unlocks scroll at 2.5s. Then the content scales from `0.96/translate-y-8` to full.

### 6.7 Interactive components

- **Navbar** — fixed, scroll-aware (`isScrolled` at 20px → blurred dark bar). Desktop nav = link list with a hash-scroll interception handler; wordmark `text-4xl sm:text-5xl` beside the logo. Mobile = full-screen drawer (`z-100`), body-scroll lock, slide-in, close button that rotates 180°. `navLinks` is computed from `pathname` (adds "Home" on non-home routes).
- **Faq** — accordion, `openIndex` state (one open at a time), `max-h-0 → max-h-96` transition, fires `faq_expand`. Accepts `title`/`subtitle` props so each page reuses it with different framing.
- **Consultation** — tabbed service selector (3 tabs) with deliverables lists; links to `/services/websites-and-web-apps`, `/services/seo`, `/services/social-media` — **routes that do not exist** (would 404).
- **BookMeetingForm** — controlled form (`name, email, contactDetail, subject, location, description`), `intl-tel-input` for the phone field, location prefilled from `freeipapi.com`, submits **in parallel to two Formspree endpoints**, status machine `idle → loading → success/error`.
- **Newsletter** — single email field → Formspree, inline validation, status machine.
- **BrandsMarquee** — two rows of "AI tools" and "tech stack" chips (not actual clients); section is `w-fit` (a layout bug — it should be full width).
- **ImpactStats** — 6-tile bento grid, `lg:h-screen`, per-tile hardcoded `style` strings (`bg-primary-color`, `bg-primary-color/70`, `/35`, `/20`), one tile with a background photo + gradient.
- **AboutPolicies** — accordion of 6 policy sections, anchors `#terms`/`#privacy`.

### 6.8 Analytics layer

`trackEvent(name, params)` in `lib/analytics.js` guards on `window.gtag`, attaches `page_location`, `page_path`, `timestamp`.
`HomeInteractionTracker` adds a **global click capture** (delegated; records element type, text, href, id, nearest section id) plus scroll-depth milestones and CTA heuristics. `TrackedLink` is a thin `next/link` wrapper for explicit events. `SchemaMarkup` injects JSON-LD (`LocalBusiness` in the root layout, `FAQPage` on the homepage).

---

## 7. Findings

### 7.1 Dead or unused code (safe to delete)

| Item | Evidence |
|---|---|
| `src/components/ui/ThemeSwitch.jsx` | 0 bytes, no imports |
| `src/components/TargetCursor.jsx` | duplicate; only `common/TargetCursor.jsx` is imported |
| `src/components/ui/button.jsx` | no imports anywhere |
| `common/StackedCard.jsx`, `common/TestimonialsSection.jsx`, `common/CaseStudiesSection.jsx`, `home/Awards.jsx` | no imports |
| `home/FoundersSection.jsx`, `home/AffiliationCarousel.jsx` | imported in `page.js` but render calls commented out |
| `Dune_Rise.otf/.ttf`, `SpaceMono-Bold.ttf` | never registered with `next/font` |
| `lucide-react`, `daisyui` | installed, no usage |
| `checkAndConsumeInitialLoad()` in `lib/navState.js` | legacy, unused |

### 7.2 Broken / incorrect behaviour

| Item | Location |
|---|---|
| `Consultation` links to non-existent `/services/*` routes → 404 | `contact/Consultation.jsx` |
| `max-screen` is not a Tailwind utility (intended `max-w-screen-xl`?) | `home/Hero.jsx:39` |
| `hover:text-primarry` typo | `layout/Navbar.jsx:217` |
| Section is `w-fit` — marquee doesn't span full width | `home/BrandsMarquee.jsx` |
| Nav links `hover:scale-[1.2]` inside a fixed-gap flex row → layout shift | `layout/Navbar.jsx:119` |
| `TargetCursor` ignores `spinDuration`, `parallaxOn`, `cursorColor` props | `app/page.js` vs `common/TargetCursor.jsx` |
| Navbar "Careers" → `/about`; "Success Stories" → `/contact-us`; footer "Newsletter" → `#newsletter` on every page (only exists in footer) | `Navbar.jsx`, `Footer.jsx` |
| `sitemap.js` lists only the 4 real routes (fine) but `robots.js` disallows `/api/` (no API exists) | `app/robots.js` |

### 7.3 Theming debt

1. **Legacy inverted alias layer** (`text-text-white` = black, `text-text-black` = #eee) with 154 usages — highest confusion risk.
2. **Four greens**: `#ABF993` (token), `#14C38E` (cursor + scroll paths, hardcoded), `#86efac` (special-text), `#0ea778` (scrollbar hover). Theme changes won't propagate.
3. **Swapped font variable names** — `--font-space-mono` loads Smooch Sans. Renaming is a one-line-each fix but touches every `font-*` mapping.
4. **Duplicate `secondary`/`primary`**; `--su` etc. DaisyUI v4 names that v5 ignores.
5. **SVG colours are baked and retinted by script** — no runtime theming path for illustrations.
6. **No `viewport`/`themeColor` export**, no `color-scheme` declaration (form controls/scrollbars can render inconsistently), no light theme.
7. **No type scale**; heading sizes are per-component ad-hoc.

### 7.4 Structural debt

- No shared `Section`/`Container` primitive → inconsistent `py-*`, `max-w-*`, and section backgrounds.
- Scroll-progress logic duplicated between `ProblemStatement` and `ProcessSteps` (candidate for one `useScrollProgress()` hook).
- Hash-scroll handling implemented three times (Navbar desktop, Navbar mobile, Footer).
- Copy hardcoded in components; only FAQs extracted.
- Repeated per-page metadata blocks (OG/Twitter/title) with near-identical strings.
- Per-item scroll listeners (3–4 per section) instead of one `IntersectionObserver`/`scroll` on the container.
- Accessibility: global `cursor: none` hides the pointer for keyboard/AT users' expectations; no `prefers-reduced-motion` handling for the intro, cursor, and scroll reveals; icon-only buttons rely on `aria-label` inconsistently; `div` containing `<img>` in `ProblemStatement` is used as a decorative frame (fine) but heading levels jump (`h1` → `h3` in sections).

---

## 8. Recommendation

If the goal is a maintainable base rather than a rewrite, this order gives the most safety per hour:

1. **Document-first, delete dead code** (§7.1). Zero risk, removes ~1,200 lines of confusion and the 0-byte `ThemeSwitch` and duplicate cursor.
2. **Kill the legacy alias layer** (`base-1a/2a/3a`, `primary-a`, `text-white`, `text-black`) by mechanically rewriting the 154 usages to the canonical tokens. This is the single biggest clarity win and is verifiable by eye.
3. **Fix the font naming** — rename the two `localFont` variables so `--font-smooch` really is Smooch Sans. Then re-declare the `@theme` font map. One file, couple of lines, no visual change.
4. **Tokenise the second green** — add `--accent-strong: #14C38E` and replace the hardcoded hexes in `TargetCursor`, `ProblemStatement`, `ProcessSteps`, `page.js`.
5. **Introduce one `Section` primitive** (`py-24`, `max-w-7xl`, `bg-base-a`) and adopt it section by section; this also fixes `max-screen` and the `w-fit` marquee.
6. **Extract `useScrollProgress(ref, {start, end})`** and move the word-split reveal into a `<ScrollRevealText>` component used by both `ProblemStatement` and `ProcessSteps`.
7. **Decide the shadcn/DaisyUI question** — either delete DaisyUI (it does nothing) and start importing shadcn/MagicUI components proper (the `components.json` intent), or delete `ui/button.jsx` and stay bespoke. `ui/ThemeSwitch.jsx` should be deleted either way, or implemented if light mode is wanted.
8. **Fix the 404 service links** — either add the three `/services/*` routes or point `Consultation` at `/contact-us`.

Not recommended right now: a full CSS-variable theme switcher. The alias layer and hardcoded greens are what block it; steps 2 and 4 unblock it cheaply.

---

## 9. Open questions

- **Is light mode intended?** The existence of a (0-byte) `ThemeSwitch` and a `--secondary` duplicate suggests it was planned. If yes, the token layer must be split into `:root` / `[data-theme]` blocks first.
- **Is `#ABF993` or `#14C38E` the brand accent?** They coexist on the homepage today.
- **Should Space Mono stay on body copy?** It is currently forced on every `div` and `p` globally.
- **Are the `common/` orphans (Testimonials, Case Studies, Awards, StackedCard) planned for future pages?** If yes they need entrances; if not they should be deleted.
- **`Consultation` routes** — build them or drop the links?
