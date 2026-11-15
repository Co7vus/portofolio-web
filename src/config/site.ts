/**
 * Central site configuration.
 * Edit this file to change your name, contact details, socials and SEO defaults.
 * Every component reads from here — there is no personal info hard-coded elsewhere.
 */
export const siteConfig = {
  name: "Disandu",
  brand: "disandu.dev", // always lower-case
  role: "Full-Stack Web Developer",
  tagline: "I design and build fast, beautiful websites that turn visitors into clients.",
  description:
    "Freelance full-stack developer crafting high-performance websites, web apps and e-commerce stores. Modern architecture, pixel-perfect design and measurable results.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:4000",
  email: "hello@example.com", // TODO: replace with your public business email
  location: "Sri Lanka · Working worldwide",
  availability: "Booking new projects",
  socials: {
    github: "https://github.com/Co7vus",
    linkedin: "https://www.linkedin.com/",
    twitter: "https://x.com/",
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
