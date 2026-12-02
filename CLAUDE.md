# Portfolio Web — Project Guide

## Description

A high-performance portfolio website for a freelance web developer. Its job is to show
potential clients what the developer can build. The site has a strong hero, services,
**live showcases of real client sites** (each with a case-study page), a clear process
and an FAQ.

The site itself is part of the pitch: it is fast (statically pre-rendered), accessible,
SEO-optimised, animated without hurting performance, and works in light and dark mode.

**Look and feel (v0.3.0):** an editorial "portfolio / CV" design inspired by a Dribbble
UX/UI designer CV. Charcoal and warm off-white bands alternate down the page, headings use a
high-contrast serif, and a lavender **hand-drawn layer** (handwritten notes, circled words,
scribbled underlines, sparkles, orbits, arrows) gives it a personal, authentic feel.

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
| `src/config/site.ts`     | Name, brand (`disandu.dev`, keep lower-case), role, tagline, **email**, location, social links, nav menu, optional **`photo`** |
| `src/data/content.ts`    | Stats, the "Hello," text (`about`), `traits`, services, `standards`, process steps, tech stack, `perks` ("Good to know."), FAQs, the footer letter (`signOff`), plus testimonials & pricing data for the currently hidden sections |
| `src/data/projects.ts`   | Showcase projects. Each one automatically gets a card (with a **live preview** when `liveUrl` is set), its own page at `/work/<slug>` and a sitemap entry |

> ⚠️ **Before going live:** the email in `site.ts` is a placeholder. Replace it with a real one.

**Hero stats strip:** `stats` in `content.ts` is empty, so the strip is hidden. Add up to four
**real** numbers (e.g. `{ value: 12, suffix: "+", label: "Sites launched" }`) and it reappears
at the bottom of the hero automatically.

**Highlighting words:** in `about` (and anything rendered with `RichText`) wrap a phrase in
`==double equals==` to give it the lavender hand-drawn underline.

**Adding your photo:** put it in `public/` (e.g. `public/me.jpg`) and set `photo: "/me.jpg"` in
`site.ts`. It appears in black and white inside the arch in the "Hello," section. Without a
photo, a line-drawn laptop is shown instead.

**Adding a showcase:** add an entry to `projects.ts` with a `liveUrl`. The card then shows the
real site live: at phone width (390px, black and white until hovered) in the numbered filmstrip,
and at desktop width (1280px) in a browser frame in its own project band and on the case-study
page, where it is also shown in a phone frame. The iframes are scaled down, lazy-loaded and
you can't click inside them. Set `short` (e.g. "Sipyana") for the filmstrip label. This only works if the target site
allows being embedded, meaning it sends no `X-Frame-Options` header or `frame-ancestors`
CSP rule. Vercel sites allow embedding by default. Cover priority: `liveUrl` → `image`
(a file in `public/projects/`) → simple wireframe placeholder.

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
| Animation     | **Framer Motion**                        | Scroll reveals, counters, rotating headline, self-drawing doodles; respects `prefers-reduced-motion` |
| Fonts         | `next/font/google`: **DM Serif Display** (headings), **Poppins** (body), **Gaegu** (handwriting) | Self-hosted at build time, no layout shift |
| Theming       | **next-themes**                          | Dark/light/system with no flash                 |
| Validation    | **Zod**                                  | One schema shared by the form and the server    |
| Email         | **Resend** (optional, lazily imported)   | Transactional email for contact enquiries       |
| Icons         | lucide-react + inline brand SVGs         | Tree-shaken icons                               |

**Rendering model**

- Every page is **pre-rendered at build time** (`/` is static, `/work/[slug]` is SSG through
  `generateStaticParams`, `dynamicParams = false` so unknown slugs return 404).
- Server Components by default. Only interactive pieces are Client Components (`"use client"`):
  Navbar, ThemeToggle, RotatingWord, LivePreview, the doodles, the Contact form, SpotlightCard and
  the animation primitives. Sections themselves (Hero, About, Work…) are Server Components.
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

- **Two surfaces ("bands").** The raw palette is on `:root` / `.dark` in `globals.css`
  (`--paper`, `--ink`, `--on-paper`, `--doodle-paper`…). A section opts into a surface with the
  class `band-paper` (off-white) or `band-ink` (charcoal). The band class re-defines the semantic
  tokens `--background`, `--foreground`, `--muted`, `--border`, `--card` and `--doodle`, so
  components just use `bg-background`, `text-foreground`, `text-muted`, `border-border`,
  `text-doodle` and automatically adapt to whichever band they are in, in light and dark mode.
  `<Section tone="ink" | "paper" rule>` wraps this.
- **Type.** `.display` = DM Serif Display headings, `font-sans` = Poppins body, `.hand` =
  Gaegu handwritten notes in the doodle colour. `.marked` = hand-drawn style underline.
- **Doodles** (`src/components/ui/doodles.tsx`): `Circled`, `Boxed`, `Squiggle`, `Sparkle`,
  `Orbit`, `Arrow`, `Swoop`, `Brace`, `Smiley`, `Heart`, `Laptop` and `Note`. They are
  decorative SVGs (`aria-hidden`) that draw themselves on scroll. Stretched ones (circles, boxes,
  braces) use a clip-path wipe *inside* the SVG, because a CSS `clip-path` on the observed element
  makes Chrome's IntersectionObserver think it is out of view.
- **Buttons:** `btnPrimary` / `btnGhost` in `src/lib/styles.ts`.
- **Colour contrast:** lavender is `#5b5fd6` on paper (4.56:1) and `#a5a8ff` on ink (6.15:1),
  and passes WCAG AA in both themes. To change the accent, edit the `--doodle-*` variables.
- The default theme is **light** (the toggle still switches to dark).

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
    │   ├── sections/          ← Hero (+ RotatingWord), About, Services, TechStack ("Toolkit"),
    │   │                         Work (filmstrip + project bands), Process, Perks ("Good to know."), FAQ
    │   │                         (+ Testimonials, Pricing, Contact: hidden, kept for later)
    │   └── ui/                ← reusable building blocks
    │       ├── primitives.tsx ← Reveal, Counter, ScrollProgressBar, Icon map
    │       ├── Section.tsx    ← Section band (paper/ink), SectionHeading, RuledStrip
    │       ├── doodles.tsx    ← hand-drawn SVG layer (Circled, Sparkle, Orbit, Arrow, Note…)
    │       ├── RichText.tsx   ← renders ==highlighted== phrases from the data files
    │       ├── SpotlightCard.tsx ← cursor-following glow card (used by hidden sections)
    │       ├── ProjectCover.tsx  ← browser frame + PhoneFrame (live preview / screenshot)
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
        ├── styles.ts          ← shared button class strings
        └── validations.ts     ← Zod contact schema (shared client/server)
```

---

## Homepage sections (in order)

Bands alternate like the pages of a printed portfolio:

1. **Hero** (ink): ruled CV strip (Portfolio 2026 | Web Developer | availability), handwritten "Hi, I'm Disandu!", serif headline "I build *websites / web apps / online stores / landing pages* that grow your business." with the rotating word circled, CTAs, and an optional ruled stats strip (hidden while `stats` is empty)
2. **Hello,** (paper, `#about`): arch portrait (photo or line-drawn laptop) with orbits, sparkles and handwritten traits, plus the intro text with underlined phrases
3. **Services** (paper): editorial numbered list (01–06)
4. **Toolkit** (paper): tech names in a scribbled box, and "every site I build comes with:" checklist
5. **Projects.** (ink, `#work`): numbered filmstrip with live phone-width previews, a brace labelled "live right now" and a "Yours?" panel. Then **one band per project** (alternating paper/ink and sides) with the live desktop preview, circled highlights, "the brief" in a scribbled box, and "Visit live site" / "Read the case study"
   - CV Buddy (AI web app / SaaS): https://cvbuddy.up.railway.app/
   - Sipyana Education Center: https://sipyana-education.vercel.app/
   - Quad-S Education: https://quad-s.vercel.app/
6. **How it works.** (paper): 4 steps with circled numbers and arrows
7. **Good to know.** (ink): line icons with handwritten notes (fast, phones first, Google-ready, you talk to me, you own it, support)
8. **Questions?** (paper): sticky heading and accessible accordion, also output as FAQ structured data
9. **Footer** (paper): ruled strip, "Thank you", email and socials, and a handwritten letter signed "Disandu"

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

### v0.3.2 (2026-12-02): Removed sample stats
- The made-up hero stats ("40+ projects", "98% satisfaction"…) were removed: `stats` in `content.ts` is now an empty, typed list, and the hero renders the stats strip only when it has entries.

### v0.3.1 (2026-12-02): CV Buddy showcase
- Added **CV Buddy** (https://cvbuddy.up.railway.app/), an AI job-application web app, as the **first** project (it shows the widest range of skills, so visitors see it first). Its case study is at `/work/cv-buddy`. The filmstrip now has 3 live panels plus "4. Yours?". Order on the page = order in `projects.ts`.
- The copy is based on the live site's own content. The stack lists only what can be confirmed from outside (Next.js, React, AI language model, Railway hosting); fill in the rest in `projects.ts`.
- The site sends no `X-Frame-Options` / `frame-ancestors`, so the live previews work. Verified: build passes, `/work/cv-buddy` returns 200 and is in the sitemap, and the previews load in the filmstrip, the project band and the phone frame.

### v0.3.0 (2026-12-02): Full UI/UX redesign: editorial "portfolio CV" look
- **New visual language**, inspired by a Dribbble UX/UI designer CV: alternating charcoal / off-white bands, DM Serif Display headings, Poppins body text, Gaegu handwriting, and a lavender hand-drawn layer that draws itself on scroll. A subtle paper grain was added. The old gradient/glow look is gone.
- **Design tokens reworked:** `band-paper` / `band-ink` surfaces re-define the semantic tokens, so components adapt to the band they are in. New `--doodle` colour. Old `--accent` tokens still resolve (to lavender), so hidden sections keep compiling.
- **New sections:** "Hello," about section (`About.tsx`) and "Good to know." (`Perks.tsx`). The tech marquee became "Toolkit"; Services became a numbered editorial list; Work became a numbered filmstrip plus one full band per project; Process uses circled numbers and arrows; FAQ uses a sticky heading.
- **Footer** is now a "Thank you" sign-off with a handwritten letter (`signOff` in `content.ts`).
- **Navbar** is a floating paper pill with the brand as serif "disandu" + handwritten ".dev". "About" was added to the nav. The mobile menu has numbered serif links.
- **Case-study pages** were redesigned: ink header with a ruled strip, preview overlapping into the paper body, circled highlights, challenge/solution with squiggles, features next to a live **phone preview**, and a "next project" band.
- `LivePreview` takes a `viewportWidth` (390 = phone). `ProjectCover` is now a neutral browser frame with a lavender offset shadow, and there is a new `PhoneFrame`.
- New data: `about`, `traits`, `standards`, `perks`, `signOff` (`content.ts`), `photo` (`site.ts`), `short` (`projects.ts`). `RichText` supports `==highlight==`.
- 404, favicon and Open Graph image were restyled to match. The default theme is now light.
- Verified: typecheck, lint and build pass; `/`, both case studies, sitemap, icon and OG image return 200, and unknown slugs return 404. Checked visually in a real headless Chromium at 1440px and 390px in light and dark mode: live previews load in the filmstrip, project bands and phone frame, and every doodle draws.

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
- [ ] Replace the placeholder email (and testimonials, if that section comes back) with real ones; optionally add real hero stats
- [ ] Add real project screenshots in `public/projects/`
- [ ] Blog / articles with MDX for SEO content marketing
- [ ] Analytics (Vercel Analytics or Plausible)
- [ ] Booking integration (Cal.com) in the contact section
- [ ] Distributed rate limiting (Upstash) for multi-region deploys
- [ ] Playwright end-to-end tests and a GitHub Actions CI pipeline
