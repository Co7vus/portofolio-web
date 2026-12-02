import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { LivePreview } from "./LivePreview";

/**
 * Project cover, in priority order:
 *  1. `liveUrl`: a live, scaled preview of the real site inside a browser frame
 *  2. `image`: a screenshot inside the same frame
 *  3. a simple wireframe placeholder
 */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const host = project.liveUrl ? new URL(project.liveUrl).host : project.slug;
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-foreground/80 bg-card shadow-[8px_8px_0_var(--doodle)]",
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-1.5 border-b border-foreground/80 px-3 py-2">
        <span className="size-2.5 rounded-full border border-foreground/70" />
        <span className="size-2.5 rounded-full border border-foreground/70" />
        <span className="size-2.5 rounded-full border border-foreground/70" />
        <span className="ml-3 truncate rounded-full border border-border px-3 py-0.5 text-[11px] text-muted">{host}</span>
      </div>
      <div className="relative flex-1">
        {project.liveUrl ? (
          <LivePreview url={project.liveUrl} title={project.title} />
        ) : project.image ? (
          <Image src={project.image} alt={`${project.title} screenshot`} fill className="object-cover object-top" sizes="(min-width: 768px) 50vw, 100vw" />
        ) : (
          <Wireframe />
        )}
      </div>
    </div>
  );
}

/** A phone outline showing the live site at mobile width. */
export function PhoneFrame({ project, className }: { project: Project; className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border-[6px] border-foreground bg-card",
        className,
      )}
    >
      <span aria-hidden className="absolute top-1.5 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-foreground" />
      {project.liveUrl ? (
        <LivePreview url={project.liveUrl} title={project.title} viewportWidth={390} />
      ) : project.image ? (
        <Image src={project.image} alt={`${project.title} on a phone`} fill className="object-cover object-top" sizes="240px" />
      ) : (
        <Wireframe />
      )}
    </div>
  );
}

function Wireframe() {
  return (
    <div aria-hidden className="absolute inset-0 space-y-3 p-6">
      <div className="h-3 w-1/2 rounded-full bg-foreground/70" />
      <div className="h-2 w-3/4 rounded-full bg-foreground/25" />
      <div className="h-2 w-2/3 rounded-full bg-foreground/25" />
      <div className="mt-6 h-24 rounded-lg border border-dashed border-foreground/30" />
    </div>
  );
}
