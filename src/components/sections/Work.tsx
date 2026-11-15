import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/primitives";
import { ProjectCover } from "@/components/ui/ProjectCover";

export function Work() {
  return (
    <Section id="work">
      <SectionHeading
        eyebrow="Selected work"
        title={<>Real sites, <span className="text-gradient">live right now</span></>}
        description="These previews are the actual websites, running live. Open one to explore it, or read how it was built."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.1}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10">
              <Link href={`/work/${p.slug}`} aria-label={`${p.title} case study`}>
                <ProjectCover project={p} className="aspect-[16/10]" />
              </Link>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  {p.category} · {p.year}
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  <Link href={`/work/${p.slug}`} className="hover:underline">{p.title}</Link>
                </h3>
                <p className="mt-2 flex-1 text-muted">{p.summary}</p>
                <div className="mt-5 flex gap-6 border-t border-border pt-5">
                  {p.highlights.slice(0, 2).map((h) => (
                    <div key={h.label}>
                      <div className="text-xl font-semibold text-gradient">{h.value}</div>
                      <div className="text-xs text-muted">{h.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                    >
                      Visit live site <ExternalLink className="size-4" />
                    </a>
                  )}
                  <Link
                    href={`/work/${p.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition hover:border-accent"
                  >
                    Case study <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
