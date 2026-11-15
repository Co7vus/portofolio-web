import { Quote } from "lucide-react";
import { testimonials } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/primitives";

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading eyebrow="Testimonials" title={<>Clients who <span className="text-gradient">came back for more</span></>} />
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-7">
              <Quote className="size-6 text-accent" />
              <blockquote className="mt-4 flex-1 text-pretty">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-semibold text-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-muted">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
