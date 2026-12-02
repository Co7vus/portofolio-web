import { perks } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Icon, Reveal } from "@/components/ui/primitives";
import { Note, Sparkle } from "@/components/ui/doodles";

/** "Good to know.": line-drawn icons with handwritten notes (the CV's "fun facts" page). */
export function Perks() {
  return (
    <Section tone="ink" aria-label="Good to know">
      <Reveal className="relative mb-16 text-center sm:mb-20">
        <h2 className="display text-6xl sm:text-8xl">Good to know.</h2>
        <Note as="p" className="mt-4" rotate={-2}>
          the stuff clients usually ask me about
        </Note>
        <Sparkle className="absolute -top-6 left-[12%] hidden size-8 animate-twinkle sm:block" />
        <Sparkle className="absolute top-4 right-[10%] hidden size-5 animate-twinkle [animation-delay:-1.5s] sm:block" />
      </Reveal>

      <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {perks.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            delay={(i % 3) * 0.08}
            className={i % 2 ? "lg:translate-y-10" : undefined}
          >
            <div className="flex items-start gap-5">
              <Icon name={p.icon} strokeWidth={1.1} className="size-14 shrink-0 text-doodle" />
              <div>
                <h3 className="display text-2xl sm:text-3xl">{p.title}</h3>
                <p className="hand mt-2 text-xl sm:text-2xl" style={{ rotate: `${i % 2 ? 1.5 : -1.5}deg` }}>
                  {p.note}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
