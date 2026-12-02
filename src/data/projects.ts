/**
 * Showcase projects. Each entry automatically gets:
 *  - a card in the "Work" section (with a live preview if `liveUrl` is set)
 *  - a statically generated page at /work/[slug]
 *  - a sitemap entry
 *
 * `highlights` are short factual facts shown as big numbers/labels.
 * `gradient` is kept for older layouts and is no longer used by the current design.
 */
export type Project = {
  slug: string;
  title: string;
  /** Short name for the numbered filmstrip, e.g. "Sipyana". Defaults to `title`. */
  short?: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: { value: string; label: string }[];
  stack: string[];
  features: string[];
  gradient: string;
  image?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "cv-buddy",
    title: "CV Buddy",
    short: "CV Buddy",
    client: "AI web app · SaaS product",
    category: "AI Web Application",
    year: "2026",
    summary:
      "An AI job-application assistant. Paste a job ad and it rewrites your CV around it, scores it the way applicant tracking systems do and drafts the cover letter, in your own template.",
    challenge:
      "Tailoring a CV for every application is slow, and most AI tools make it worse: they pad CVs with skills and numbers that aren't true, and they throw away the layout people spent hours on.",
    solution:
      "A full web app built around one master CV. Users upload a PDF or Word file, paste a job ad (or import it from a link), and get a tailored CV in about a minute. Every rewritten bullet sits next to the original, nothing is invented, and the user's own fonts, columns and colours are kept. An ATS score, cover-letter drafts, version history and an application tracker turn it into one workspace from \"I'll apply\" to \"I got the interview\".",
    highlights: [
      { value: "~1 min", label: "To tailor a CV" },
      { value: "ATS", label: "Keyword score & insights" },
      { value: "3", label: "Export formats" },
    ],
    stack: ["Next.js", "React", "AI language model", "Railway"],
    features: [
      "CV tailored to any job ad",
      "ATS keyword score & insights",
      "Cover-letter drafts",
      "Keeps your own template",
      "Side-by-side changes, never invents",
      "Version history",
      "Application tracker",
      "PDF / Word / HTML export",
      "Live demo without sign-up",
      "Export or delete all your data",
    ],
    gradient: "from-slate-900 via-violet-700 to-sky-400",
    liveUrl: "https://cvbuddy.up.railway.app/",
  },
  {
    slug: "sipyana-education",
    title: "Sipyana Education Center",
    short: "Sipyana",
    client: "Tuition centre · Sri Lanka",
    category: "Education Website",
    year: "2026",
    summary:
      "A clean, friendly website for a tuition centre serving students from the Grade 5 Scholarship exam all the way to A/L.",
    challenge:
      "Parents needed a quick way to see which classes are offered, check the weekly timetable and get in touch, without phoning around or digging through social media posts.",
    solution:
      "A fast, mobile-first single-page site. Programmes are organised by grade, there is a clear timetable and an FAQ, and the enquiry form turns the parent's details into a ready-to-send WhatsApp message. Reserving a seat takes one tap.",
    highlights: [
      { value: "5", label: "Programmes showcased" },
      { value: "Gr 5 – A/L", label: "Levels covered" },
      { value: "1-tap", label: "WhatsApp enquiries" },
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Google Fonts", "Vercel"],
    features: [
      "Programmes by grade (Scholarship → A/L)",
      "Weekly timetable",
      "Enquiry form → WhatsApp message",
      "Click-to-call & WhatsApp buttons",
      "FAQ for parents",
      "Fully responsive, mobile-first",
    ],
    gradient: "from-blue-800 via-indigo-700 to-amber-400",
    liveUrl: "https://sipyana-education.vercel.app/",
  },
  {
    slug: "quad-s-education",
    title: "Quad-S Education",
    short: "Quad-S",
    client: "Tuition & exam prep · Colombo 04",
    category: "Education Website",
    year: "2026",
    summary:
      "A modern site for a Colombo tuition centre. It presents Grade 1 to A/L learning in four clear levels and makes booking a visit effortless.",
    challenge:
      "The centre wanted to stand out with a premium, trustworthy look. It also needed to explain its teaching method and make its Colombo 04 location easy to find.",
    solution:
      "An editorial-style single-page site with a strong headline, four learning levels, a step-by-step teaching method, a sample timetable, a location map with directions, and a \"Book a visit\" form that goes straight to WhatsApp.",
    highlights: [
      { value: "Gr 1 – 13", label: "Four learning levels" },
      { value: "4-step", label: "Teaching method" },
      { value: "1-tap", label: "Book-a-visit via WhatsApp" },
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Google Fonts", "Vercel"],
    features: [
      "Four learning levels",
      "Assess → Teach → Practise → Review method",
      "Sample weekly timetable",
      "Location map + Google Maps link",
      "Book-a-visit form → WhatsApp",
      "Copy-number & click-to-call",
    ],
    gradient: "from-indigo-950 via-indigo-600 to-rose-400",
    liveUrl: "https://quad-s.vercel.app/",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
