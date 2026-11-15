import { Check } from "lucide-react";
import { services } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon, Reveal } from "@/components/ui/primitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Services"
        title={<>Everything you need to <span className="text-gradient">win online</span></>}
        description="From a sharp landing page to a full web platform — designed, built and launched end-to-end by one dedicated developer."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <SpotlightCard className="h-full p-7">
              <div className="mb-5 grid size-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                <Icon name={s.icon} />
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.description}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 text-accent-2" /> {p}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
