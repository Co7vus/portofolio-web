import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Perks } from "@/components/sections/Perks";
import { TechStack } from "@/components/sections/TechStack";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/content";

export default function Home() {
  // Structured data so search engines understand who you are and what you offer.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: siteConfig.brand,
      description: siteConfig.description,
      url: siteConfig.url,
      email: siteConfig.email,
      areaServed: "Worldwide",
      founder: { "@type": "Person", name: siteConfig.name, jobTitle: siteConfig.role },
      sameAs: Object.values(siteConfig.socials),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Bands alternate paper / ink, like the pages of a printed portfolio */}
      <Hero />
      <About />
      <Services />
      <TechStack />
      <Work />
      <Process />
      <Perks />
      <FAQ />
    </>
  );
}
