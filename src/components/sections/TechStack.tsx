import { standards, techStack } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/primitives";
import { Arrow, Boxed, Note, Sparkle } from "@/components/ui/doodles";

/** "Toolkit": the technologies I use, and what every site comes with. */
export function TechStack() {
  return (
    <Section id="toolkit" rule className="grid gap-16 md:grid-cols-2 md:gap-12">
      <div>
        <Reveal>
          <h2 className="display text-6xl sm:text-8xl">Toolkit</h2>
          <p className="mt-6 max-w-md text-pretty text-muted sm:text-lg">
            Modern, battle-tested technology, picked for each project rather than forced onto it.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative mt-10">
          <Boxed className="px-7 py-8 sm:px-10">
            <ul className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Technologies I use">
              {techStack.map((t) => (
                <li key={t} className="text-sm tracking-wide uppercase sm:text-base">
                  {t}
                </li>
              ))}
            </ul>
          </Boxed>
          <div aria-hidden className="mt-2 flex items-start justify-end gap-2 pr-4">
            <Arrow className="w-12 -scale-x-100" delay={0.6} />
            <Note className="text-xl" rotate={-4}>
              always learning
              <br />
              new tricks
            </Note>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="md:pt-6">
        <div className="relative">
          <Note as="p" className="text-2xl sm:text-3xl" rotate={-2}>
            every site I build comes with:
          </Note>
          <Sparkle className="absolute -top-6 right-6 size-7 animate-twinkle" />
        </div>
        <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
          {standards.map((s) => (
            <li key={s} className="flex gap-3 border-b border-border py-3.5 text-[0.95rem]">
              <span aria-hidden className="hand text-xl leading-none">
                ✓
              </span>
              {s}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
