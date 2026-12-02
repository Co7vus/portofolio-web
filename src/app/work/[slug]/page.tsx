import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { PhoneFrame, ProjectCover } from "@/components/ui/ProjectCover";
import { Reveal } from "@/components/ui/primitives";
import { RuledStrip } from "@/components/ui/Section";
import { Arrow, Circled, Note, Sparkle, Squiggle } from "@/components/ui/doodles";
import { btnGhost, btnPrimary } from "@/lib/styles";

type Params = { params: Promise<{ slug: string }> };

/** Pre-render every case study at build time (SSG). */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} — Case study`,
    description: p.summary,
    openGraph: { title: `${p.title} — Case study`, description: p.summary },
  };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      {/* Header (ink) */}
      <header className="band-ink grain relative overflow-hidden pt-24 pb-56 sm:pt-28 sm:pb-72">
        <RuledStrip items={[<>{project.category}</>, <>{project.year}</>, <>{project.client.split("·")[0].trim()}</>]} />
        <div className="relative mx-auto max-w-5xl px-5 pt-14 sm:px-8 sm:pt-20">
          <Link href="/#work" className="flex w-fit items-center gap-2 text-sm text-muted transition hover:text-foreground">
            <ArrowLeft className="size-4" /> All projects
          </Link>
          <Note as="p" className="mt-10 text-2xl" rotate={-3}>
            case study no. {idx + 1}
          </Note>
          <h1 className="display mt-3 text-6xl text-balance sm:text-8xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-pretty text-muted sm:text-xl">{project.summary}</p>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-8`}>
              Visit live site <ArrowUpRight className="size-4" />
            </a>
          )}
          <Sparkle className="absolute top-24 right-8 hidden size-10 animate-twinkle sm:block" />
          <Sparkle className="absolute top-44 right-24 hidden size-5 animate-twinkle [animation-delay:-1.4s] sm:block" />
        </div>
      </header>

      {/* Body (paper) */}
      <div className="band-paper grain">
        <div className="mx-auto max-w-5xl px-5 pb-24 sm:px-8 sm:pb-32">
          <Reveal className="relative -mt-40 sm:-mt-56">
            <ProjectCover project={project} className="aspect-[16/10] sm:aspect-[16/9]" />
          </Reveal>

          <ul className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-2 text-center sm:gap-6">
            {project.highlights.map((h, j) => (
              <li key={h.label} style={{ rotate: `${[-3, 2, -1][j % 3]}deg` }}>
                <Circled delay={0.2 + j * 0.15} className="hand block px-2 py-4 sm:px-5">
                  <span className="block text-2xl font-bold sm:text-4xl">{h.value}</span>
                  <span className="mt-1 block text-base leading-tight sm:text-xl">{h.label}</span>
                </Circled>
              </li>
            ))}
          </ul>

          <div className="mt-24 grid gap-14 md:grid-cols-2 md:gap-16">
            <Reveal>
              <h2 className="display text-4xl sm:text-5xl">The challenge</h2>
              <Squiggle className="mt-2 h-3 w-40" />
              <p className="mt-6 text-pretty text-muted sm:text-lg">{project.challenge}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-4xl sm:text-5xl">The solution</h2>
              <Squiggle className="mt-2 h-3 w-40" delay={0.2} />
              <p className="mt-6 text-pretty text-muted sm:text-lg">{project.solution}</p>
            </Reveal>
          </div>

          <div className="mt-24 grid items-center gap-14 border-t border-border pt-20 md:grid-cols-[1.3fr_1fr]">
            <Reveal>
              <h2 className="display text-4xl sm:text-5xl">Key features</h2>
              <ul className="mt-8">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 border-b border-border py-3.5">
                    <span aria-hidden className="hand text-xl leading-none">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <h2 className="mt-14 text-sm font-medium">Built with</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li key={t} className="rounded-full border border-border px-3 py-1 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="relative mx-auto w-full max-w-[16rem]">
              <PhoneFrame project={project} className="aspect-[9/19] rotate-2" />
              <div aria-hidden className="absolute -top-14 -left-20 hidden items-end gap-1 lg:flex">
                <Note rotate={-6}>on a phone</Note>
                <Arrow className="w-12 rotate-[40deg]" delay={0.4} />
              </div>
            </Reveal>
          </div>

          {project.liveUrl && (
            <Reveal className="mt-24 text-center">
              <Note as="p" className="text-2xl sm:text-3xl" rotate={-2}>
                don&apos;t take my word for it, try it yourself:
              </Note>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                  Visit live site <ArrowUpRight className="size-4" />
                </a>
                <Link href="/#work" className={btnGhost}>
                  More work
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </div>

      {/* Next project (ink) */}
      {next.slug !== project.slug && (
        <Link href={`/work/${next.slug}`} className="band-ink grain group block">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-5 py-16 sm:px-8 sm:py-20">
            <div>
              <Note as="p" rotate={-3}>
                next project
              </Note>
              <p className="display mt-2 text-4xl sm:text-6xl">{next.title}</p>
            </div>
            <ArrowRight className="size-10 shrink-0 transition group-hover:translate-x-2" strokeWidth={1.2} />
          </div>
        </Link>
      )}
    </article>
  );
}
