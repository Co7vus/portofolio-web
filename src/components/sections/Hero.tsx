import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { stats } from "@/data/content";
import { Counter, Reveal } from "@/components/ui/primitives";
import { RuledStrip } from "@/components/ui/Section";
import { Arrow, Circled, Note, Sparkle, Swoop } from "@/components/ui/doodles";
import { btnGhost, btnPrimary } from "@/lib/styles";
import { RotatingWord } from "./RotatingWord";

const words = ["websites", "web apps", "online stores", "landing pages"];

export function Hero() {
  const year = new Date().getFullYear();

  return (
    <section className="band-ink grain relative overflow-hidden pt-24 sm:pt-28">
      <RuledStrip
        items={[
          <>Portfolio {year}</>,
          <>{siteConfig.role.replace("Full-Stack ", "")}</>,
          <span key="a" className="inline-flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span className="hidden sm:inline">{siteConfig.availability}</span>
            <span className="sm:hidden">Available</span>
          </span>,
        ]}
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-20 text-center sm:px-8 sm:pt-12 sm:pb-24">
        {/* Handwritten intro with a swoop leading into the headline */}
        <Reveal className="relative mx-auto mb-4 w-fit sm:mb-2">
          <Swoop className="absolute -top-6 -left-32 hidden w-24 -scale-x-100 rotate-12 sm:block" delay={0.3} />
          <Note className="text-3xl sm:text-4xl" rotate={-4}>
            Hi, I&apos;m {siteConfig.name}!
          </Note>
          <Sparkle className="absolute -top-4 -right-8 size-6 animate-twinkle" delay={0.8} />
        </Reveal>

        <h1 className="display">
          <Reveal as="span" delay={0.05} className="block text-[2.9rem] leading-[1.05] sm:text-8xl lg:text-[7.25rem]">
            I build{" "}
            <Circled delay={0.6} loopClassName="-inset-y-[6%] h-[112%]" className="italic">
              <RotatingWord words={words} className="text-doodle" />
            </Circled>
          </Reveal>
          <Reveal as="span" delay={0.15} className="mt-3 block text-3xl sm:mt-5 sm:text-5xl lg:text-6xl">
            that grow your business.
          </Reveal>
        </h1>

        <Reveal delay={0.25} className="mx-auto mt-8 max-w-xl">
          <p className="text-pretty text-muted sm:text-lg">{siteConfig.tagline}</p>
        </Reveal>

        <Reveal delay={0.35} className="relative mx-auto mt-10 flex w-fit flex-col items-center gap-3 sm:flex-row">
          <Link href="#work" className={btnPrimary}>
            See my work <ArrowDownRight className="size-4" />
          </Link>
          <Link href="#services" className={btnGhost}>
            What I offer
          </Link>
          <div aria-hidden className="absolute top-1/2 -left-44 hidden w-40 lg:block">
            <Note className="text-xl" rotate={-6}>
              they&apos;re real,
              <br />
              live sites!
            </Note>
            <Arrow className="mt-1 ml-16 w-16 rotate-12" delay={1} />
          </div>
        </Reveal>

        <Sparkle className="absolute top-24 left-[8%] hidden size-8 animate-twinkle sm:block" delay={1} />
        <Sparkle className="absolute top-44 left-[13%] hidden size-4 animate-twinkle [animation-delay:-1.2s] sm:block" delay={1.1} />
        <Sparkle className="absolute right-[9%] bottom-40 hidden size-7 animate-twinkle [animation-delay:-2s] sm:block" delay={1.2} />
      </div>

      {/* Stats, as a ruled strip (only shown when `stats` has entries) */}
      {stats.length > 0 && (
        <dl className="border-t border-border">
          <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse items-center px-3 py-7 text-center ${i % 2 ? "border-l" : ""} ${i > 0 ? "sm:border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} border-border`}
              >
                <dt className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
                <dd className="display text-4xl sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </div>
        </dl>
      )}
    </section>
  );
}
