import Image from "next/image";
import { siteConfig } from "@/config/site";
import { about, traits } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/RichText";
import { Laptop, Note, Orbit, Sparkle } from "@/components/ui/doodles";
import { cn } from "@/lib/utils";

/** Where each handwritten trait sits around the portrait (desktop layout). */
const traitSpots = [
  "top-[4%] left-[2%] -rotate-6",
  "top-[1%] right-[0%] rotate-3",
  "top-[38%] -left-[4%] -rotate-3",
  "top-[52%] -right-[3%] rotate-2",
  "bottom-[10%] left-[0%] rotate-3",
  "bottom-[2%] right-[6%] -rotate-4",
];

export function About() {
  return (
    <Section id="about" className="grid items-center gap-16 md:grid-cols-[1fr_1.1fr] md:gap-10">
      {/* Portrait */}
      <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-[26rem]">
        <div className="absolute inset-x-[18%] inset-y-[8%] overflow-hidden rounded-t-full rounded-b-[2.5rem] border border-foreground/80 bg-ink">
          {siteConfig.photo ? (
            <Image
              src={siteConfig.photo}
              alt={`Portrait of ${siteConfig.name}`}
              fill
              sizes="(min-width: 768px) 260px, 60vw"
              className="object-cover grayscale"
            />
          ) : (
            <div className="band-ink grid size-full place-items-center">
              <div className="w-3/4 text-center">
                <Laptop className="w-full" />
                <Note className="mt-3 text-xl" rotate={-3}>
                  hello, world!
                </Note>
              </div>
            </div>
          )}
        </div>

        <Orbit className="absolute top-[46%] left-[-2%] w-[104%] -rotate-12" delay={0.2} />
        <Orbit className="absolute top-[62%] left-[4%] w-[92%] rotate-[14deg]" delay={0.5} />
        <Sparkle className="absolute top-[12%] left-[42%] size-7 animate-twinkle" delay={0.9} />
        <Sparkle className="absolute top-[20%] left-[26%] size-4 animate-twinkle [animation-delay:-1s]" delay={1} />
        <Sparkle className="absolute bottom-[14%] left-[30%] size-5 animate-twinkle [animation-delay:-2s]" delay={1.1} />

        <ul aria-label="A few words about me">
          {traits.slice(0, traitSpots.length).map((t, i) => (
            <li key={t} className={cn("hand absolute text-lg sm:text-2xl", traitSpots[i])}>
              {t}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Copy */}
      <div>
        <Reveal>
          <h2 className="display text-7xl sm:text-9xl md:text-right">Hello,</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 space-y-5 text-pretty sm:text-lg [&_p]:leading-relaxed">
          {about.map((para) => (
            <RichText key={para.slice(0, 24)} text={para} />
          ))}
        </Reveal>
        <Reveal delay={0.2} className="mt-8">
          <p className="text-sm text-muted">
            Based in <span className="text-foreground">{siteConfig.location}</span>
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
