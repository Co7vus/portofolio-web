import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects, type Project } from "@/data/projects";
import { Reveal } from "@/components/ui/primitives";
import { LivePreview } from "@/components/ui/LivePreview";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Arrow, Boxed, Brace, Circled, Note, Smiley, Sparkle } from "@/components/ui/doodles";
import { btnGhost, btnPrimary } from "@/lib/styles";
import { cn } from "@/lib/utils";

const shortName = (p: Project) => p.short ?? p.title;

export function Work() {
  const n = projects.length;
  return (
    <>
      <section id="work" className="band-ink grain overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <h2 className="display flex items-center gap-4 text-6xl sm:text-8xl">
                Projects.
                <Smiley className="size-12 sm:size-16" delay={0.4} />
              </h2>
              <Note as="p" className="mt-3 ml-1" rotate={-2}>
                tap one to jump to the details
              </Note>
            </Reveal>
            <Reveal delay={0.1} className="md:text-right">
              <Note as="p" className="text-2xl sm:text-3xl" rotate={-3}>
                &ldquo;Are these real?&rdquo;
              </Note>
              <p className="mt-2 max-w-xs text-sm text-muted md:ml-auto">
                Yes! Every preview below is the actual website, running live right now.
              </p>
            </Reveal>
          </div>

          {/* Filmstrip */}
          <Reveal delay={0.15} className="mx-auto mt-16 max-w-4xl">
            <ol
              style={{ "--cols": n + 1, "--n": n } as React.CSSProperties}
              className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] md:gap-5 md:overflow-visible md:px-0 md:pb-0"
            >
              {projects.map((p, i) => (
                <li key={p.slug} className="w-[62%] shrink-0 snap-center md:w-auto">
                  <a href={`#project-${p.slug}`} className="group block" aria-label={`${p.title}: jump to project`}>
                    <div className="relative aspect-[9/16] overflow-hidden rounded-xl border border-border bg-card grayscale transition duration-500 group-hover:-translate-y-1.5 group-hover:grayscale-0 group-focus-visible:grayscale-0">
                      {p.liveUrl && <LivePreview url={p.liveUrl} title={p.title} viewportWidth={390} />}
                    </div>
                    <p className="display mt-3 text-xl sm:text-2xl">
                      {i + 1}. {shortName(p)}
                    </p>
                  </a>
                </li>
              ))}
              <li className="w-[62%] shrink-0 snap-center md:w-auto">
                <a href={`mailto:${siteConfig.email}`} className="group block" aria-label="Your project could be next: email me">
                  <div className="relative grid aspect-[9/16] place-items-center rounded-xl border-2 border-dashed border-border p-6 text-center transition group-hover:border-doodle">
                    <div>
                      <Sparkle className="mx-auto mb-4 size-8 animate-twinkle" />
                      <Note className="text-2xl sm:text-3xl" rotate={-4}>
                        your website
                        <br />
                        could be next
                      </Note>
                      <Arrow className="mx-auto mt-4 w-14 rotate-[100deg]" delay={0.5} />
                    </div>
                  </div>
                  <p className="display mt-3 text-xl sm:text-2xl">
                    {n + 1}. Yours?
                  </p>
                </a>
              </li>

              {/* Brace under the real projects */}
              <li aria-hidden className="hidden text-center md:block md:[grid-column:1/span_var(--n)]">
                <Brace className="h-6 w-full" delay={0.6} />
                <Note className="mt-1">live right now</Note>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      {projects.map((p, i) => (
        <ProjectFeature key={p.slug} project={p} index={i} />
      ))}
    </>
  );
}

/** One project, given its own band, like a page in a printed portfolio. */
function ProjectFeature({ project: p, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const tone = flip ? "band-ink" : "band-paper";

  return (
    <section
      id={`project-${p.slug}`}
      aria-labelledby={`project-${p.slug}-title`}
      className={cn(tone, "grain overflow-hidden border-t border-border")}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Visual */}
        <Reveal className={cn("relative", flip && "lg:order-2")}>
          <Link href={`/work/${p.slug}`} aria-label={`${p.title} case study`} className="group block">
            <ProjectCover
              project={p}
              className={cn(
                "aspect-[16/10] transition duration-500 group-hover:rotate-0",
                flip ? "rotate-[1.5deg]" : "-rotate-[1.5deg]",
              )}
            />
          </Link>
          <Note className={cn("absolute -top-10 text-xl", flip ? "right-2" : "left-2")} rotate={flip ? 3 : -4}>
            the real site, live ↓
          </Note>

          <ul className="mt-14 grid grid-cols-3 gap-2 text-center sm:gap-4">
            {p.highlights.map((h, j) => (
              <li key={h.label} style={{ rotate: `${[-3, 2, -1][j % 3]}deg` }}>
                <Circled delay={0.2 + j * 0.15} className="hand block px-2 py-4 sm:px-4">
                  <span className="block text-2xl font-bold sm:text-3xl">{h.value}</span>
                  <span className="mt-1 block text-base leading-tight sm:text-lg">{h.label}</span>
                </Circled>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Copy */}
        <div className={cn(flip ? "lg:order-1" : "lg:text-right")}>
          <Reveal>
            <Note as="p" rotate={flip ? -3 : 2}>
              {p.category} · {p.year}
            </Note>
            <h3 id={`project-${p.slug}-title`} className="display mt-3 text-5xl text-balance sm:text-7xl">
              {p.title}
            </h3>
            <p className="mt-3 text-sm text-muted">{p.client}</p>
            <p className="mt-6 text-pretty sm:text-lg">{p.summary}</p>
          </Reveal>

          <Reveal delay={0.1} className={cn("mt-10 max-w-md", !flip && "lg:ml-auto")}>
            <div className={cn("flex items-end gap-2", !flip && "lg:justify-end")}>
              <Note rotate={-3}>the brief</Note>
              <Arrow className="mb-1 w-10 rotate-[70deg]" delay={0.3} />
            </div>
            <Boxed className="mt-1 text-left text-[0.95rem] leading-relaxed" delay={0.4}>
              {p.challenge}
            </Boxed>
          </Reveal>

          <Reveal delay={0.2} className={cn("mt-10 flex flex-wrap gap-3", !flip && "lg:justify-end")}>
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                Visit live site <ArrowUpRight className="size-4" />
              </a>
            )}
            <Link href={`/work/${p.slug}`} className={btnGhost}>
              Read the case study <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
