import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { LivePreview } from "./LivePreview";

/**
 * Project cover, in priority order:
 *  1. `liveUrl`: a live, scaled preview of the real site inside a browser frame
 *  2. `image`: a screenshot
 *  3. a generated browser mockup on the project's gradient
 */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  if (project.liveUrl) {
    const host = new URL(project.liveUrl).host;
    return (
      <div className={cn("relative overflow-hidden bg-gradient-to-br p-[5%] pb-0", project.gradient, className)}>
        <div className="flex h-full flex-col overflow-hidden rounded-t-xl border border-white/25 bg-white/10 shadow-2xl backdrop-blur transition duration-500 group-hover:-translate-y-1">
          <div className="flex shrink-0 items-center gap-1.5 bg-black/30 px-3 py-2">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate rounded-md bg-white/15 px-3 py-0.5 font-mono text-[11px] text-white/90">{host}</span>
          </div>
          <div className="relative flex-1">
            <LivePreview url={project.liveUrl} title={project.title} />
          </div>
        </div>
      </div>
    );
  }

  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={project.image} alt={`${project.title} screenshot`} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br", project.gradient, className)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_50%)]" />
      <div className="absolute inset-x-[8%] top-[14%] bottom-0 rounded-t-xl border border-white/30 bg-white/15 shadow-2xl backdrop-blur-md transition duration-500 group-hover:top-[10%]">
        <div className="flex items-center gap-1.5 border-b border-white/20 px-3 py-2">
          <span className="size-2 rounded-full bg-white/60" />
          <span className="size-2 rounded-full bg-white/40" />
          <span className="size-2 rounded-full bg-white/30" />
          <span className="ml-3 h-2 w-1/3 rounded-full bg-white/25" />
        </div>
        <div className="space-y-3 p-5">
          <div className="h-3 w-1/2 rounded-full bg-white/70" />
          <div className="h-2 w-3/4 rounded-full bg-white/40" />
          <div className="h-2 w-2/3 rounded-full bg-white/40" />
        </div>
      </div>
      <span className="absolute top-4 left-5 text-sm font-semibold tracking-tight text-white drop-shadow">{project.title}</span>
    </div>
  );
}
