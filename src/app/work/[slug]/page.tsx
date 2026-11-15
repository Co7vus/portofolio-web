import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Reveal } from "@/components/ui/primitives";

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
    <article className="mx-auto max-w-5xl px-4 pt-28 pb-24 sm:px-6 sm:pt-36">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground">
        <ArrowLeft className="size-4" /> All projects
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {project.category} · {project.year} · {project.client}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-xl text-muted">{project.summary}</p>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-medium text-accent hover:underline">
            Visit live site <ExternalLink className="size-4" />
          </a>
        )}
      </header>

      <Reveal>
        <ProjectCover project={project} className="mt-12 aspect-[16/9] rounded-3xl border border-border" />
      </Reveal>

      <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
        {project.highlights.map((h) => (
          <div key={h.label} className="bg-card p-6 text-center">
            <dd className="text-3xl font-semibold text-gradient sm:text-4xl">{h.value}</dd>
            <dt className="mt-1 text-sm text-muted">{h.label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-12 md:grid-cols-3">
        <div className="space-y-10 md:col-span-2">
          <Reveal>
            <h2 className="text-2xl font-semibold">The challenge</h2>
            <p className="mt-3 text-lg text-muted">{project.challenge}</p>
          </Reveal>
          <Reveal>
            <h2 className="text-2xl font-semibold">The solution</h2>
            <p className="mt-3 text-lg text-muted">{project.solution}</p>
          </Reveal>
          <Reveal>
            <h2 className="text-2xl font-semibold">Key features</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                  <Check className="size-5 shrink-0 text-accent-2" /> {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <aside>
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Tech stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t} className="rounded-full border border-border bg-card px-3 py-1 text-sm">{t}</li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl border border-border bg-card p-6">
            <p className="font-medium">See it in action</p>
            <p className="mt-1 text-sm text-muted">This site is live. Open it and try it on your phone.</p>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-medium text-white">
                Visit live site <ExternalLink className="size-4" />
              </a>
            ) : (
              <Link href="/#work" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-medium text-white">
                More work <ArrowRight className="size-4" />
              </Link>
            )}
          </div>
        </aside>
      </div>

      <Link href={`/work/${next.slug}`} className="group mt-24 flex items-center justify-between rounded-3xl border border-border bg-card p-8 transition hover:border-accent/50">
        <div>
          <p className="text-sm text-muted">Next project</p>
          <p className="mt-1 text-2xl font-semibold">{next.title}</p>
        </div>
        <ArrowRight className="size-6 transition group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
