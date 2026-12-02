import { cn } from "@/lib/utils";
import { Reveal } from "./primitives";
import { Note } from "./doodles";

export type Tone = "paper" | "ink";

/**
 * A full-width "band" of the page. `tone` switches the whole colour scheme
 * (paper = off-white, ink = charcoal); `rule` draws a hairline on top, like the
 * dividers between sections of a printed CV.
 */
export function Section({
  id,
  children,
  className,
  tone = "paper",
  rule = false,
  "aria-label": ariaLabel,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: Tone;
  rule?: boolean;
  "aria-label"?: string;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(tone === "ink" ? "band-ink" : "band-paper", "grain", rule && "border-t border-border")}
    >
      <div className={cn("mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32", className)}>{children}</div>
    </section>
  );
}

/** Big serif heading with an optional handwritten aside. */
export function SectionHeading({
  title,
  note,
  eyebrow,
  description,
  className,
  children,
}: {
  title: React.ReactNode;
  note?: React.ReactNode;
  /** Small handwritten label above the title. */
  eyebrow?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
  /** @deprecated kept for the hidden sections; headings are left-aligned now. */
  center?: boolean;
}) {
  return (
    <Reveal className={cn("mb-14 sm:mb-20", className)}>
      {eyebrow && <Note className="mb-3 text-2xl">{eyebrow}</Note>}
      <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
        <h2 className="display text-6xl sm:text-8xl">{title}</h2>
        {note && (
          <Note className="mb-2" rotate={-4}>
            {note}
          </Note>
        )}
        {children}
      </div>
      {description && <p className="mt-6 max-w-xl text-pretty text-muted sm:text-lg">{description}</p>}
    </Reveal>
  );
}

/** Three-cell ruled strip (e.g. "2026 | Web Developer | Disandu"), like a CV header. */
export function RuledStrip({ items, className }: { items: React.ReactNode[]; className?: string }) {
  return (
    <div className={cn("border-y border-border", className)}>
      <ul className="mx-auto grid max-w-6xl grid-cols-3 text-center text-xs sm:text-[0.95rem]">
        {items.map((item, i) => (
          <li key={i} className={cn("px-2 py-4 sm:py-5", i > 0 && "border-l border-border")}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
