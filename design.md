# design.md — Araa Soft Website
> Living design document. Edit freely — this is the source of truth before any frontend changes are made.

---

## 1. Project Overview

| Field | Value |
|---|---|
| **Brand** | Araa Soft |
| **Domain** | araasoft.com |
| **Stack** | Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · DaisyUI · shadcn/ui |
| **Animation** | Framer Motion · GSAP |
| **Icons** | Phosphor Icons · Lucide React |

**What this site does:** Markets Araa Soft's three core services to local trade businesses and contractors — custom web dev, Google Local SEO (Map Pack), and AI lead automation.

**Audience:** Small-to-mid-size contractors, trades businesses (plumbers, roofers, landscapers, etc.) — not tech-savvy, outcome-driven, respond to confidence and social proof.

---

## 2. Current Design System

### 2.1 Color Palette

| Token | Hex | Role |
|---|---|---|
| `--base-a` | `#000000` | Page background |
| `--base-b` | `#1a1a1a` | Cards, elevated surfaces |
| `--base-c` | `#333333` | Borders, dividers, muted surfaces |
| `--text-content` | `#eeeeee` | Body text |
| `--primary-color` | `#ABF993` | CTA buttons, active states, scrollbar, accents |
| `--secondary-color` | `#ABF993` | _(same as primary — intentional or not?)_ |
| `--special-text` | `#86efac` | Highlighted text, accent-foreground |
| `--destructive` | `#ef4444` | Error states |

> **Note:** Primary and secondary are identical. Decide if a distinct secondary is needed.

### 2.2 Typography

| Variable | Font | Usage |
|---|---|---|
| `--font-space-mono` | **Smooch Sans** (variable TTF) | Headings, buttons, nav links — labeled "space-mono" in code _(naming is reversed — see issues)_ |
| `--font-smooch` | **Space Mono** (monospace TTF) | Body text, paragraphs, `<p>`, `<div>` |

> ⚠️ The font variable names are **swapped** in code. `--font-space-mono` loads `SmoochSans-VariableFont` and vice versa. This is a known bug to fix.

**Current type scale (Tailwind defaults, no custom scale defined):**
- Hero H1: `text-5xl` → `text-8xl` (responsive)
- Nav links: `text-sm font-semibold`
- Body: `text-lg` / `text-xl`

**Typeface personality:**
- Smooch Sans = wide, humanist, versatile — good for display
- Space Mono = fixed-width, techy, code-feel — intentional for body? Creates contrast.

### 2.3 Spacing & Layout

- Max content width: `max-w-7xl` (navbar) — no consistent `max-screen` utility defined globally yet
- Base border radius: `--radius: 0.45rem` (very tight, nearly sharp)
- Section padding: varies per component — **not standardized**
- Grid: not systematically defined — ad-hoc per section

### 2.4 Motion

- Page view transition: disabled (`animation: none`)
- Custom cursor: `TargetCursor` component — circular spinner, green, parallax-enabled
- Scroll-based animations: some sections use Framer Motion (to be confirmed per component)
- GSAP: installed but usage scope TBD

---

## 3. Page Structure (Homepage)

| Order | Section | Component | Status |
|---|---|---|---|
| 1 | **Navbar** | `layout/Navbar.jsx` | ✅ Active |
| 2 | **Hero** | `home/Hero.jsx` | ✅ Active — video bg, single CTA |
| 3 | **Services Overview** | `common/ServicesOverview.jsx` | ✅ Active |
| 4 | **Problem Statement** | `home/ProblemStatement.jsx` | ✅ Active |
| 5 | **Process Steps** | `process/ProcessSteps.jsx` | ✅ Active |
| 6 | **Impact Stats** | `common/ImpactStats.jsx` | ✅ Active |
| 7 | **Brands Marquee** | `home/BrandsMarquee.jsx` | ✅ Active |
| 8 | **FAQ** | `common/Faq.jsx` | ✅ Active |
| 9 | **Contact CTA** | `common/ContactCta.jsx` | ✅ Active |
| 10 | **Footer** | `layout/Footer.jsx` | ✅ Active |
| — | Affiliation Carousel | `home/AffiliationCarousel.jsx` | 🚫 Commented out |
| — | Who We Help | `home/WhoWeHelp.jsx` | 🚫 Commented out |
| — | Founders Section | `home/FoundersSection.jsx` | 🚫 Commented out |

### Other Pages

| Route | Status |
|---|---|
| `/services` | Exists |
| `/about` | Exists (labeled "Careers" in nav — mismatch?) |
| `/contact-us` | Exists |

---

## 4. Component Inventory

### Navbar
- Fixed top, scroll-aware (transparent → blurred dark)
- Logo: image + "Araa Soft" wordmark side by side
- Desktop nav: 4 links + "Get In Touch" pill CTA
- Mobile: full-screen drawer with slide-in animation
- **Issues:** "Careers" link goes to `/about` — likely mislabeled

### Hero
- Full viewport (`min-h-[95vh]`), black bg
- Background: dual video (desktop/mobile) at 60% opacity + black/50 overlay
- Content: H1 headline + subtext + mobile CTA button
- Stats row is commented out (was: Niches, Businesses Helped, Satisfied Clients)
- **Issue:** No desktop CTA button visible — only mobile has one

### Custom Cursor
- Green circular spinner, hides default cursor
- Elements with `cursor-target` class get special hover treatment

---

## 5. Open Design Questions

> Fill these in or leave comments — they guide what gets fixed first.

- [ ] **Hero CTA on desktop?** Should there be a primary CTA button below the headline on desktop, or is the navbar "Get In Touch" sufficient?
- [ ] **Stats row in Hero** — bring back the "10+ Niches / 10+ Businesses / 10+ Clients" row, or replace with something stronger?
- [ ] **Font intent** — is the Space Mono monospace intentional for body text? It gives a "techy" feel. Keep or swap to a more readable sans?
- [ ] **Section spacing** — standardize vertical padding between sections? Currently inconsistent.
- [ ] **Primary vs Secondary color** — both are `#ABF993`. Should secondary be different?
- [ ] **"Careers" nav link** — should it go to `/about` or a separate `/careers` page?
- [ ] **Commented-out sections** — which of the 3 commented-out sections should be restored?
- [ ] **Dark/Light mode** — is a light mode planned? Currently hard-coded dark.
- [ ] **Mobile hero** — no CTA visible on mobile after the subtext without scrolling. Is this intentional?

---

## 6. Design Principles (Agreed Upon)

- **Dark-first.** Black base, neon-green accent. High contrast, confident.
- **Technical but accessible.** Space Mono for code-feel on body — but readability matters.
- **Bold, not loud.** One strong visual moment per section (hero video, not scattered effects).
- **Contractor trust signals.** Copy and layout must feel credible and direct, not startup-trendy.

---

## 7. Fix Priority List

> Reorder or check off as we work through them.

- [ ] Fix swapped font variable names (`--font-space-mono` / `--font-smooch`)
- [ ] Add desktop hero CTA button
- [ ] Standardize section vertical padding (pick one rhythm, apply everywhere)
- [ ] Fix "Careers" nav link label / destination
- [ ] Define a custom type scale in `globals.css`
- [ ] Decide on secondary color and differentiate if needed
- [ ] Review and tighten mobile hero layout
- [ ] Audit and restore or remove commented-out sections
- [ ] Review each section's spacing and visual weight

---

## 8. Assets

| Asset | Path | Notes |
|---|---|---|
| Logo | `/public/image.png` | Used in navbar and OG tags |
| Hero video (desktop) | `/public/hero.mp4` | Shows tech/coding environment |
| Hero video (mobile) | `/public/hero_mobile.mp4` | |
| Fonts | `src/fonts/` | Smooch Sans variable, Space Mono |

---

*Last updated: 2026-10-19 · Edit this file directly to update design decisions.*
