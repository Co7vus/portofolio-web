/** Shared button styles. Colours come from the surrounding band (paper / ink). */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-doodle";

/** Solid pill with a lavender "printed" offset shadow on hover. */
export const btnPrimary = `${base} bg-foreground text-background hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--doodle)]`;

/** Outlined pill. */
export const btnGhost = `${base} border border-foreground/40 hover:border-foreground hover:bg-foreground/5`;
