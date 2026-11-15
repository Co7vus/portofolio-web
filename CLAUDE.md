# Portfolio Web — Project Guide

## Description

A high-performance portfolio website for a freelance web developer. Its job is to show
potential clients what the developer can build. The site has a strong hero, services,
**live showcases of real client sites** (each with a case-study page), a clear process
and an FAQ.

The site itself is part of the pitch: it is fast (statically pre-rendered), accessible,
SEO-optimised, animated without hurting performance, and works in light and dark mode.

### Original brief (from the owner)

> I want a portfolio website where my clients who want websites can view and get an
> understanding of my capabilities before going through with my services. This website
> should fully showcase how capable I am and should convince them to go with my services.
> It should use the highest-end architecture and features. Keep this file updated with all
> changes, the architecture, file structure, versions, how to start the server, and a
> proper description.

**Instructions for Claude:** after every change, update this file: the changelog,
the file structure (if it changed) and any new setup steps.

---

## Quick start

Requirements: **Node.js 20+** (developed on Node 24.x, npm 11.x).

```bash
npm install            # install dependencies
cp .env.example .env.local   # optional: configure email + site URL
npm run dev            # dev server with Turbopack → http://localhost:4000
```

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Start the dev server with hot reload (Turbopack) |
| `npm run build`     | Production build (static pre-render of all pages)|
| `npm start`         | Serve the production build on port 4000 |
| `npm run lint`      | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript type checking with no output          |

### Environment variables (`.env.local`)

| Variable               | Required | Purpose                                                        |
| ---------------------- | -------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | In prod  | Canonical URL, used by the sitemap, robots and Open Graph tags |
| `RESEND_API_KEY`       | No       | Enables real email delivery through [Resend](https://resend.com). Without it, enquiries are logged to the server console |
| `CONTACT_TO_EMAIL`     | No       | Inbox that receives enquiries (defaults to `siteConfig.email`) |
| `CONTACT_FROM_EMAIL`   | No       | Sender address (must be a domain verified in Resend)           |

### Deploying

The recommended host is **Vercel**: import the repo, set the env vars, deploy. Any Node host
works too: `npm run build && npm start`.

---

## Customising content (no coding knowledge needed)

All personal info and copy are kept in three files:

| File                     | Edit this to change…                                                    |
| ------------------------ | ----------------------------------------------------------------------- |
| `src/config/site.ts`     | Name, brand (`disandu.dev`, keep lower-case), role, tagline, **email**, location, social links, nav menu |
| `src/data/content.ts`    | Stats, services, process steps, tech stack, FAQs (plus testimonials & pricing data for the currently hidden sections) |
| `src/data/projects.ts`   | Showcase projects. Each one automatically gets a card (with a **live preview** when `liveUrl` is set), its own page at `/work/<slug>` and a sitemap entry |

> ⚠️ **Before going live:** the hero stats (`stats` in `content.ts`) are still **sample numbers**,
> and the email in `site.ts` is a placeholder. Replace them with real values.

**Adding a showcase:** add an entry to `projects.ts` with a `liveUrl`. The card then shows the
real site live in a browser frame. The iframe renders the site at 1280px wide and scales it
down; it is lazy-loaded and you can't click inside it. This only works if the target site
allows being embedded, meaning it sends no `X-Frame-Options` header or `frame-ancestors`
CSP rule. Vercel sites allow embedding by default. Cover priority: `liveUrl` → `image`
(a file in `public/projects/`) → generated gradient mockup.

### Hidden sections (kept for later)

The **Pricing**, **Testimonials** and **Contact** sections were removed from the homepage on
request (v0.2.0), but their code is kept so they can be restored easily:
`src/components/sections/{Pricing,Testimonials,Contact}.tsx`, their data in `content.ts`, and
the contact Server Action in `src/app/actions/contact.ts`. To bring one back, import it in
`src/app/page.tsx`, re-add its nav link in `site.ts`, and point the CTAs back to `#contact`.

---

## Architecture

**Stack**

| Layer         | Choice                                   | Why                                             |
| ------------- | ---------------------------------------- | ----------------------------------------------- |
| Framework     | **Next.js 15 (App Router)** + React 19   | Server Components, static generation, server actions |
| Language      | **TypeScript** (strict)                  | Type safety for content and components          |
| Styling       | **Tailwind CSS v4**                      | CSS-first design tokens, no runtime cost        |
| Animation     | **Framer Motion**                        | Scroll reveals, counters, rotating headline; respects `prefers-reduced-motion` |
| Theming       | **next-themes**                          | Dark/light/system with no flash                 |
| Validation    | **Zod**                                  | One schema shared by the form and the server    |
| Email         | **Resend** (optional, lazily imported)   | Transactional email for contact enquiries       |
| Icons         | lucide-react + inline brand SVGs         | Tree-shaken icons                               |

**Rendering model**

- Every page is **pre-rendered at build time** (`/` is static, `/work/[slug]` is SSG through
  `generateStaticParams`, `dynamicParams = false` so unknown slugs return 404).
- Server Components by default. Only interactive pieces are Client Components (`"use client"`):
  Navbar, ThemeToggle, Hero, Contact form, SpotlightCard and the animation primitives.
- The contact form uses a **Server Action** (`src/app/actions/contact.ts`) with `useActionState`.
  There is no separate API route, and the form still submits without client JS.

**Contact form pipeline**

`form submit → Server Action → Zod validation → honeypot check → per-IP rate limit (5 per 10 min) → Resend email (or console log in dev) → status returned to the form`

The rate limiter is in-memory, so it is per server instance. For multi-instance production,
swap it for Upstash Redis.

**SEO and sharing**

- Metadata API: title template, description, keywords, Open Graph and Twitter cards
- `opengraph-image.tsx`: generates a 1200×630 social share image from `siteConfig`
- `icon.tsx`: generates the favicon
- `sitemap.ts` and `robots.ts`: generated, and include every case study
- JSON-LD structured data: `ProfessionalService` and `FAQPage` (FAQ rich results on Google)

**Security**

Set in `next.config.ts`: HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
Referrer-Policy and Permissions-Policy. The `X-Powered-By` header is disabled. Input is
validated server-side, and the form has a honeypot and a rate limit.

**Accessibility**

Skip-to-content link, semantic landmarks, labelled form fields with `aria-invalid` and
`aria-describedby`, an `aria-live` form status, a keyboard-accessible FAQ (native `<details>`),
and reduced-motion support in both CSS and Framer Motion.

**Design system**

Colour tokens are defined as CSS variables in `globals.css` (`--background`, `--foreground`,
`--muted`, `--card`, `--border`, `--accent`, `--accent-2`, `--ring`) with a `.dark` override.
They are exposed to Tailwind via `@theme inline`, so you use them as `bg-card`, `text-muted`,
`from-accent` and so on. To change the brand colour, edit `--accent` and `--accent-2`.

---

## File structure

```
portofolio-web/
├── CLAUDE.md                  ← this file (project docs + changelog)
├── .env.example               ← template for environment variables
├── next.config.ts             ← security headers, image formats
├── package.json               ← scripts & dependencies
├── tsconfig.json              ← TS config (alias @/* → src/*)
├── eslint.config.mjs
├── postcss.config.mjs         ← Tailwind v4 PostCSS plugin
├── public/                    ← static assets (put project screenshots in public/projects/)
└── src/
    ├── app/                   ← Next.js App Router
    │   ├── layout.tsx         ← root layout: fonts, metadata, theme, navbar, footer
    │   ├── page.tsx           ← homepage: assembles sections + JSON-LD
    │   ├── globals.css        ← Tailwind import, design tokens, keyframes, utilities
    │   ├── not-found.tsx      ← custom 404
    │   ├── sitemap.ts         ← /sitemap.xml
    │   ├── robots.ts          ← /robots.txt
    │   ├── opengraph-image.tsx← generated social share image
    │   ├── icon.tsx           ← generated favicon
    │   ├── actions/
    │   │   └── contact.ts     ← Server Action: validate, rate-limit, send email
    │   └── work/[slug]/
    │       └── page.tsx       ← case-study page (SSG)
    ├── components/
    │   ├── layout/            ← Navbar, Footer, ThemeProvider, ThemeToggle
    │   ├── sections/          ← Hero, TechStack, Services, Work, Process, FAQ
    │   │                         (+ Testimonials, Pricing, Contact: hidden, kept for later)
    │   └── ui/                ← reusable building blocks
    │       ├── primitives.tsx ← Reveal, Counter, ScrollProgressBar, Icon map
    │       ├── Section.tsx    ← Section wrapper + SectionHeading
    │       ├── SpotlightCard.tsx ← cursor-following glow card
    │       ├── ProjectCover.tsx  ← live preview / screenshot / mockup cover
    │       ├── LivePreview.tsx   ← scaled, lazy iframe of a live site
    │       ├── ScrollProgress.tsx
    │       └── BrandIcons.tsx ← GitHub / LinkedIn / X SVGs
    ├── config/
    │   └── site.ts            ← ★ personal info & nav (edit me)
    ├── data/
    │   ├── content.ts         ← ★ services, pricing, FAQ, testimonials… (edit me)
    │   └── projects.ts        ← ★ case studies (edit me)
    └── lib/
        ├── utils.ts           ← cn() class-name helper
        └── validations.ts     ← Zod contact schema (shared client/server)
```

---

## Homepage sections (in order)

1. **Hero**: availability badge, rotating headline "I build *websites / web apps / online stores / landing pages* that grow your business.", CTAs (See my work, What I offer), animated stat counters
2. **Tech stack marquee**: infinite scrolling list of technologies (pauses on hover)
3. **Services**: 6 service cards with a cursor-spotlight hover effect
4. **Work**: live showcases of real sites, with "Visit live site" and "Case study" buttons
   - Sipyana Education Center: https://sipyana-education.vercel.app/
   - Quad-S Education: https://quad-s.vercel.app/
5. **Process**: 4-step timeline (Discover → Design → Build → Launch)
6. **FAQ**: accessible accordion, also output as FAQ structured data

---

## Versions

| Package        | Version  |
| -------------- | -------- |
| next           | 15.5.x   |
| react / react-dom | 19.1.0 |
| typescript     | ^5       |
| tailwindcss    | ^4       |
| framer-motion  | see `package.json` |
| zod            | see `package.json` |
| next-themes, resend, lucide-react, clsx, tailwind-merge | see `package.json` |

---

## Changelog

### v0.2.2 (2026-11-15): Brand name
- The brand is now **disandu.dev**, always lower-case (`siteConfig.brand`). It appears in the navbar logo, page titles, social share image, footer and structured data.
- The favicon now shows a lower-case "d", and the footer copyright uses the brand.
- The personal name (`siteConfig.name` = "Disandu") stays capitalised in sentences such as "Hi, I'm Disandu".

### v0.2.1 (2026-11-15): Fixed live previews and the font
- **Live previews were stuck on the loading shimmer.** The iframe started at `opacity: 0` and only appeared after its `onLoad` event, which never reached React in this setup. The fix in `LivePreview.tsx`: the iframe is mounted by our own IntersectionObserver (300px before it scrolls into view) instead of `loading="lazy"`, it is always visible, and the shimmer sits behind it until the site paints. Verified in a real-time headless Chromium: both sites load inside the frames.
- **Geist font was never applied.** The font CSS variables were on `<body>`, but Tailwind v4 resolves `--font-sans` on `<html>`, so every page used the system fallback font (wide word spacing on Linux). The variables now go on `<html>` and `<body>` uses `font-sans`.
- Testing tip: Chromium's `--virtual-time-budget` screenshots show cross-origin iframes as blank. Use a real-time browser (e.g. Puppeteer with a wait) to check the previews.

### v0.2.0 (2026-11-15): Real showcases and a simpler homepage
- **Hero headline fixed.** The old rotating word used overlapping looped animations, so at times no word was visible and the headline read "I build ___ that grow…". It now uses a state-based rotator (`AnimatePresence mode="wait"`) that always shows exactly one word. The longest word reserves the width, and screen readers get the full list.
- **Removed from the homepage:** the Pricing, Testimonials and Contact sections. The component files are kept for later; see "Hidden sections".
- CTAs that pointed to `#contact` now point to `#work` and `#services`. "Pricing" was removed from the nav, the mobile menu has no Contact link, and the navbar button now says "View my work".
- **Real showcases:** the four sample projects were replaced with two real sites, Sipyana Education Center and Quad-S Education. Their case-study pages are `/work/sipyana-education` and `/work/quad-s-education`. Old sample slugs now return 404.
- New `LivePreview` component shows each site live in a browser frame on its card and case-study page.
- `Project.results` (made-up metrics) was replaced by `Project.highlights` (factual facts), and `liveUrl` was added. The case-study sidebar CTA is now "Visit live site".
- Verified: typecheck and lint pass, removed sections are gone from the HTML, and the new case pages return 200.

### v0.1.1 (2026-11-15): Port change
- Dev and production servers now run on **port 4000** instead of 3000, because 3000 is used by another site on this machine. The port is set with `-p 4000` in the `dev` and `start` scripts in `package.json`.
- Updated the default `NEXT_PUBLIC_SITE_URL` in `.env.example` and `src/config/site.ts` to `http://localhost:4000`.

### v0.1.0 (2026-11-15): Initial build
- Scaffolded Next.js 15 + TypeScript + Tailwind v4 + ESLint (App Router, `src/` dir, Turbopack).
- Added design-token theme with dark/light mode (next-themes), gradient brand accents, grid background and floating glow orbs.
- Built all homepage sections: Hero, TechStack, Services, Work, Process, Testimonials, Pricing, FAQ, Contact.
- Added SSG case-study pages at `/work/[slug]` with results, challenge/solution, features, stack and a "next project" link.
- Contact form: Server Action, Zod validation, honeypot, IP rate limiting, Resend email with a console-log fallback.
- SEO: metadata, generated OG image and favicon, sitemap, robots, JSON-LD (ProfessionalService + FAQPage).
- Security headers, custom 404, skip link, scroll-progress bar, reduced-motion support.
- All content centralised in `src/config/site.ts` and `src/data/*`. Sample projects, testimonials and stats are placeholders.
- Verified: `typecheck`, `lint` and `build` pass, and all routes return the expected status codes.

---

## Roadmap / ideas
- [ ] Replace placeholder projects, testimonials, stats and email with real ones
- [ ] Add real project screenshots in `public/projects/`
- [ ] Blog / articles with MDX for SEO content marketing
- [ ] Analytics (Vercel Analytics or Plausible)
- [ ] Booking integration (Cal.com) in the contact section
- [ ] Distributed rate limiting (Upstash) for multi-region deploys
- [ ] Playwright end-to-end tests and a GitHub Actions CI pipeline
