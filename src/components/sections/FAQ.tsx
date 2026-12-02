import { Plus } from "lucide-react";
import { faqs } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/primitives";
import { Arrow, Note, Sparkle } from "@/components/ui/doodles";

/** Native <details> accordion: accessible and works without JavaScript. */
export function FAQ() {
  return (
    <Section id="faq" className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
      <Reveal className="md:sticky md:top-32 md:self-start">
        <h2 className="display relative w-fit text-6xl sm:text-8xl">
          Questions?
          <Sparkle className="absolute -top-5 -right-7 size-7 animate-twinkle" />
        </h2>
        <div aria-hidden className="mt-6 flex items-start gap-2">
          <Note rotate={-4}>
            anything else?
            <br />
            just ask me!
          </Note>
          <Arrow className="mt-4 w-14 rotate-12" delay={0.4} />
        </div>
      </Reveal>

      <Reveal delay={0.1} className="border-t border-foreground/80">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-border [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-doodle">
              <span className="display text-xl sm:text-2xl">{f.q}</span>
              <Plus
                strokeWidth={1.5}
                className="size-6 shrink-0 text-doodle transition-transform duration-300 group-open:rotate-45"
              />
            </summary>
            <p className="max-w-prose pb-6 text-pretty text-muted">{f.a}</p>
          </details>
        ))}
      </Reveal>
    </Section>
  );
}
