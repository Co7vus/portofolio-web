import { services } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon, Reveal } from "@/components/ui/primitives";
import { Sparkle } from "@/components/ui/doodles";

/** Editorial, numbered list of services: one ruled row each. */
export function Services() {
  return (
    <Section id="services" rule>
      <SectionHeading
        title="Services"
        note={<>everything, from idea to launch</>}
        description="From a sharp landing page to a full web platform: designed, built and launched end-to-end by one dedicated developer."
      />

      <ol className="border-t border-foreground/80">
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.04}>
            <div className="group relative grid gap-4 border-b border-border py-8 transition-colors hover:bg-foreground/[0.03] sm:grid-cols-[5rem_1fr_1.2fr] sm:gap-8 sm:py-10">
              <span className="hand text-4xl" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex items-start gap-3">
                <h3 className="display text-3xl transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
                  {s.title}
                </h3>
                <Sparkle className="mt-1 size-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div>
                <p className="text-pretty text-muted">{s.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="rounded-full border border-border px-3 py-1 text-xs sm:text-sm">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <Icon
                name={s.icon}
                strokeWidth={1.4}
                className="absolute top-8 right-0 size-7 text-doodle sm:hidden"
              />
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
