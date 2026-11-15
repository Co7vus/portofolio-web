import { techStack } from "@/data/content";

/** Infinite, pause-on-hover marquee of technologies. */
export function TechStack() {
  const items = [...techStack, ...techStack];
  return (
    <section aria-label="Technologies I use" className="border-y border-border py-10">
      <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">
        Built with modern, battle-tested technology
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused]">
          {items.map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= techStack.length}
              className="rounded-full border border-border bg-card px-5 py-2 text-sm whitespace-nowrap"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
