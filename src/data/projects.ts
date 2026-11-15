/**
 * Showcase projects. Each entry automatically gets:
 *  - a card in the "Work" section (with a live preview if `liveUrl` is set)
 *  - a statically generated page at /work/[slug]
 *  - a sitemap entry
 *
 * `highlights` are short factual facts shown as big numbers/labels.
 * `gradient` is the fallback cover when there is no `liveUrl` or `image`.
 */
export type Project = {
  slug: string;
  title: string;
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
    slug: "sipyana-education",
    title: "Sipyana Education Center",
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
