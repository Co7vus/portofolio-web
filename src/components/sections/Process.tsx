import { process } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon, Reveal } from "@/components/ui/primitives";

export function Process() {
  return (
    <Section id="process">
      <SectionHeading
        eyebrow="How it works"
        title={<>A clear process, <span className="text-gradient">zero surprises</span></>}
        description="You always know what's happening, what's next and what it costs."
      />
      <div className="relative grid gap-6 md:grid-cols-4">
        <div aria-hidden className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-accent via-accent-2 to-accent md:block" />
        {process.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.1}>
            <div className="relative text-center md:text-left">
              <div className="relative mx-auto mb-5 grid size-12 place-items-center rounded-full border border-border bg-background text-accent shadow-lg shadow-accent/10 md:mx-0">
                <Icon name={step.icon} />
                <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-foreground text-[10px] font-bold text-background">
                  {i + 1}
                </span>
              </div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">{step.duration}</p>
              <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
