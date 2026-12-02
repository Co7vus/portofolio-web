/**
 * Marketing content for the homepage sections.
 * Replace the sample copy with your own — the UI adapts to however many items you add.
 */

export type IconName =
  | "layout"
  | "cart"
  | "app"
  | "gauge"
  | "search"
  | "wrench"
  | "compass"
  | "pen"
  | "code"
  | "rocket"
  | "zap"
  | "phone"
  | "message"
  | "key"
  | "heart"
  | "accessibility";

/**
 * Optional stats strip at the bottom of the hero. It is hidden while this list
 * is empty. Only add real, verifiable numbers, e.g.
 *   { value: 12, suffix: "+", label: "Sites launched" }
 * Use up to 4 items.
 */
export const stats: { value: number; suffix: string; label: string }[] = [];

/**
 * The "Hello," section. Wrap a phrase in ==double equals== to underline it
 * with the hand-drawn lavender line.
 */
export const about = [
  "I'm Disandu, a freelance full-stack web developer from Sri Lanka, working with clients all over the world. I design and build websites for ==small businesses, tutors, shops and startups== that want to look professional and be easy to find.",
  "I care about the details your visitors never notice but always feel: ==pages that load instantly==, work on every phone and show up on Google. When you work with me you talk directly to the person building your site, ==no agency and no hand-offs.==",
];

/** Handwritten words floating around the portrait. */
export const traits = ["reliable", "detail-obsessed", "fast replies", "honest", "curious", "calm under deadlines"];

/** "Every site I build comes with…" list in the Toolkit section. */
export const standards = [
  "Mobile-first, responsive layouts",
  "Fast loading & Core Web Vitals",
  "SEO basics: metadata, sitemap",
  "Accessible to keyboard & screen readers",
  "Clean, readable, documented code",
  "Contact forms that reach you",
  "Analytics-ready",
  "Free support after launch",
];

/** "Good to know." section: the things clients usually ask about. */
export const perks: { icon: IconName; title: string; note: string }[] = [
  { icon: "zap", title: "Fast by default", note: "pages load in about a second, even on mobile data" },
  { icon: "phone", title: "Phones first", note: "most of your visitors are on a phone, so that's where I start" },
  { icon: "search", title: "Ready for Google", note: "clean code, metadata & sitemaps so people find you" },
  { icon: "message", title: "You talk to me", note: "no account manager. The person you message is the person building it" },
  { icon: "key", title: "You own it", note: "code, domain & content are yours. No lock-in" },
  { icon: "heart", title: "Here after launch", note: "questions after go-live? I'm still a message away" },
];

/** The handwritten letter in the footer. */
export const signOff = [
  "Thanks for scrolling all the way down here!",
  "Every project I take on gets my full attention. You'll talk to me directly, from the first call to launch day and after it.",
  "If you've got a website in mind, even just a rough idea, I'd love to hear about it.",
];

export const services: {
  icon: IconName;
  title: string;
  description: string;
  points: string[];
}[] = [
  {
    icon: "layout",
    title: "Business Websites",
    description:
      "Custom, conversion-focused sites that make your brand look as good as the work you do.",
    points: ["Custom design", "CMS so you can edit content", "Mobile-first"],
  },
  {
    icon: "cart",
    title: "E-commerce",
    description:
      "Online stores with secure checkout, inventory and payments that sell around the clock.",
    points: ["Stripe / PayPal", "Product management", "Order emails"],
  },
  {
    icon: "app",
    title: "Web Applications",
    description:
      "Dashboards, portals and SaaS products with authentication, databases and APIs.",
    points: ["Auth & roles", "REST / GraphQL APIs", "Realtime features"],
  },
  {
    icon: "gauge",
    title: "Performance & Core Web Vitals",
    description:
      "Slow sites lose customers. I audit and optimise until pages load in under a second.",
    points: ["Lighthouse 95+", "Image & font optimisation", "Edge caching"],
  },
  {
    icon: "search",
    title: "SEO Foundations",
    description:
      "Technical SEO baked in from day one so Google can find, understand and rank you.",
    points: ["Structured data", "Sitemaps & metadata", "Open Graph images"],
  },
  {
    icon: "wrench",
    title: "Care & Maintenance",
    description:
      "Ongoing updates, backups, monitoring and improvements so your site never falls behind.",
    points: ["Monthly updates", "Uptime monitoring", "Priority support"],
  },
];

export const process: { icon: IconName; title: string; description: string; duration: string }[] = [
  {
    icon: "compass",
    title: "Discover",
    description:
      "A free call to understand your business, goals and audience. You get a clear proposal and fixed quote.",
    duration: "Day 1–3",
  },
  {
    icon: "pen",
    title: "Design",
    description:
      "Wireframes and high-fidelity designs you can click through. We iterate until it feels right.",
    duration: "Week 1–2",
  },
  {
    icon: "code",
    title: "Build",
    description:
      "Clean, tested, production-grade code with a live preview link updated as I work.",
    duration: "Week 2–5",
  },
  {
    icon: "rocket",
    title: "Launch & Grow",
    description:
      "Deployment, analytics, SEO checks and a handover session. Then ongoing support if you need it.",
    duration: "Launch day +",
  },
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Stripe",
  "Vercel",
  "AWS",
  "Docker",
  "Figma",
  "Framer Motion",
  "Sanity CMS",
  "Supabase",
];

export const testimonials = [
  {
    quote:
      "Our new site loads instantly and enquiries doubled in the first month. Communication was excellent the whole way through.",
    name: "Sample Client",
    role: "Founder, Local Café",
  },
  {
    quote:
      "He understood exactly what we needed and delivered ahead of schedule. The admin dashboard saves our team hours every week.",
    name: "Sample Client",
    role: "Operations Lead, Logistics Startup",
  },
  {
    quote:
      "Professional, fast and genuinely cares about results. Our online store finally looks like a premium brand.",
    name: "Sample Client",
    role: "Owner, Fashion Boutique",
  },
];

export const pricing = [
  {
    name: "Starter",
    price: "From $499",
    description: "A polished one-page site or landing page to get you online fast.",
    features: [
      "Single-page responsive site",
      "Contact form",
      "Basic SEO setup",
      "1 round of revisions",
      "Delivered in ~1 week",
    ],
    featured: false,
  },
  {
    name: "Business",
    price: "From $1,499",
    description: "A complete multi-page website built to win customers.",
    features: [
      "Up to 8 custom pages",
      "CMS for easy editing",
      "Advanced SEO & analytics",
      "Animations & interactions",
      "3 rounds of revisions",
      "30 days free support",
    ],
    featured: true,
  },
  {
    name: "Custom",
    price: "Let's talk",
    description: "E-commerce, web apps and anything that needs custom logic.",
    features: [
      "Custom features & integrations",
      "Auth, payments, dashboards",
      "Scalable cloud architecture",
      "Dedicated project timeline",
      "Ongoing maintenance plans",
    ],
    featured: false,
  },
];

export const faqs = [
  {
    q: "How long does a website take?",
    a: "A landing page usually takes about a week. A full business website is typically 3–5 weeks, and web applications depend on scope — you'll get a clear timeline in the proposal.",
  },
  {
    q: "Do I own the website and code?",
    a: "Yes. Once the project is paid in full, you own everything — code, design and content. I'll hand over all repositories and accounts.",
  },
  {
    q: "Can I update the content myself?",
    a: "Absolutely. Most projects include a simple CMS so you can edit text, images and blog posts without touching code.",
  },
  {
    q: "What do you need from me to get started?",
    a: "A short call about your goals, any branding you already have (logo, colours), and your content. If you don't have content yet, I can help plan it.",
  },
  {
    q: "How does payment work?",
    a: "Typically 50% upfront to book your slot and 50% on launch. Larger projects can be split into milestones.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes — every project includes free post-launch support, and optional monthly care plans cover updates, backups, monitoring and small changes.",
  },
];
