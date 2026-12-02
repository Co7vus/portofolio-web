import { process } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/primitives";
import { Arrow, Circled } from "@/components/ui/doodles";

export function Process() {
  return (
    <Section id="process" rule>
      <SectionHeading
        title="How it works."
        note="no surprises, promise"
        description="You always know what's happening, what's next and what it costs."
      />

      <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {process.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.12} className="relative">
            <div className="flex items-center gap-3">
              <Circled delay={0.2 + i * 0.2} className="hand text-4xl font-bold">
                {i + 1}
              </Circled>
              <span className="hand text-xl">{step.duration}</span>
            </div>
            <h3 className="display mt-5 text-3xl sm:text-4xl">{step.title}</h3>
            <p className="mt-3 text-pretty text-muted">{step.description}</p>

            {i < process.length - 1 && (
              <Arrow
                className="absolute top-2 -right-9 hidden w-12 lg:block"
                delay={0.5 + i * 0.2}
              />
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
