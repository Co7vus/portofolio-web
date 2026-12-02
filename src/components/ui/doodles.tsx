"use client";

import { useId, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The hand-drawn layer of the design: loose circles, underlines, sparkles,
 * orbits, arrows… All are decorative (aria-hidden), use `currentColor`
 * (lavender by default via `text-doodle`) and "draw themselves" when they
 * scroll into view. With reduced motion they are simply shown.
 */
function Doodle({
  viewBox,
  paths,
  className,
  stretch = false,
  strokeWidth = 2,
  delay = 0,
  duration = 0.9,
}: {
  viewBox: string;
  paths: string[];
  className?: string;
  /** Stretch to the container (for circles/boxes around content). */
  stretch?: boolean;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
}) {
  const reduce = useReducedMotion();
  const svgProps = {
    viewBox,
    "aria-hidden": true,
    focusable: "false" as const,
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    preserveAspectRatio: stretch ? "none" : "xMidYMid meet",
    className: cn("pointer-events-none overflow-visible text-doodle", className),
  };

  /*
   * Stretched doodles keep a constant line width (non-scaling-stroke), but
   * Chrome then measures dashes in screen space, which breaks the pathLength
   * "draw" animation. So they are revealed with a left-to-right pen wipe.
   */
  if (stretch) return <WipeDoodle svgProps={svgProps} paths={paths} delay={delay} duration={duration} />;

  return (
    <svg {...svgProps}>
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            pathLength: { duration, delay: delay + i * 0.15, ease: "easeInOut" },
            opacity: { duration: 0.01, delay: delay + i * 0.15 },
          }}
        />
      ))}
    </svg>
  );
}

/**
 * Reveals a stretched doodle with a left-to-right wipe. The wipe is an
 * animated <clipPath> rect *inside* the SVG: a CSS clip-path on the SVG itself
 * would make IntersectionObserver treat it as out of view (Chrome applies the
 * target's own clip-path), so doodles near the screen edge never appeared.
 */
function WipeDoodle({
  svgProps,
  paths,
  delay,
  duration,
}: {
  svgProps: React.SVGProps<SVGSVGElement>;
  paths: string[];
  delay: number;
  duration: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const id = `wipe-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const shown = reduce || inView;

  return (
    <svg ref={ref} {...svgProps}>
      <defs>
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <motion.rect
            x={-0.2}
            y={-0.5}
            height={2}
            initial={false}
            animate={{ width: shown ? 1.4 : 0 }}
            transition={reduce ? { duration: 0 } : { duration, delay, ease: "easeInOut" }}
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {paths.map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}

type P = { className?: string; delay?: number; strokeWidth?: number };

/** A loose loop drawn around inline content, e.g. <Circled>UX/UI</Circled>. */
export function Circled({
  children,
  className,
  delay,
  loopClassName,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  loopClassName?: string;
}) {
  return (
    <span className={cn("relative inline-block px-[0.45em] py-[0.15em]", className)}>
      <Doodle
        stretch
        delay={delay}
        viewBox="0 0 200 100"
        className={cn("absolute -inset-x-[6%] -inset-y-[22%] h-[144%] w-[112%]", loopClassName)}
        paths={["M 132 10 C 80 2, 22 10, 8 42 C -2 70, 50 94, 108 92 C 164 90, 196 72, 194 46 C 192 18, 150 4, 96 8"]}
      />
      <span className="relative">{children}</span>
    </span>
  );
}

/** A scribbled rounded box drawn around a block of content. */
export function Boxed({ children, className, delay }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn("relative px-6 py-5", className)}>
      <Doodle
        stretch
        delay={delay}
        viewBox="0 0 300 120"
        className="absolute inset-0 size-full"
        paths={[
          "M 22 12 C 92 5, 210 7, 286 12 C 295 40, 293 80, 287 107 C 200 115, 90 113, 13 108 C 7 80, 7 40, 15 10 C 40 6, 60 8, 82 7",
        ]}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

export const Squiggle = ({ className, delay, strokeWidth }: P) => (
  <Doodle
    stretch
    delay={delay}
    strokeWidth={strokeWidth}
    viewBox="0 0 200 20"
    className={className}
    paths={["M 2 14 C 40 6, 80 6, 120 10 S 180 16, 198 6"]}
  />
);

export const Sparkle = ({ className, delay, strokeWidth = 1.6 }: P) => (
  <Doodle
    delay={delay}
    duration={0.6}
    strokeWidth={strokeWidth}
    viewBox="0 0 24 24"
    className={className}
    paths={["M12 1 C12.8 8 15.6 11 23 12 C15.6 13 12.8 16 12 23 C11.2 16 8.4 13 1 12 C8.4 11 11.2 8 12 1 Z"]}
  />
);

/** A tilted ellipse, like a planet's orbit. */
export const Orbit = ({ className, delay, strokeWidth }: P) => (
  <Doodle
    delay={delay}
    duration={1.4}
    strokeWidth={strokeWidth}
    viewBox="0 0 300 120"
    className={className}
    paths={["M 60 98 C 10 92, 2 70, 30 52 C 80 20, 220 4, 278 22 C 310 34, 290 64, 240 82 C 180 104, 90 110, 40 96"]}
  />
);

/** Curved arrow pointing right. Flip it with `-scale-x-100`, rotate with `rotate-*`. */
export const Arrow = ({ className, delay, strokeWidth }: P) => (
  <Doodle
    delay={delay}
    strokeWidth={strokeWidth}
    viewBox="0 0 100 60"
    className={className}
    paths={["M 4 50 C 20 12, 58 4, 92 20", "M 80 9 L 93 20 L 79 28"]}
  />
);

/** Swoopy loop line, used to lead the eye from a note to a heading. */
export const Swoop = ({ className, delay, strokeWidth }: P) => (
  <Doodle
    delay={delay}
    duration={1.2}
    strokeWidth={strokeWidth}
    viewBox="0 0 160 90"
    className={className}
    paths={["M 156 14 C 120 2, 70 0, 52 22 C 38 40, 60 58, 72 42 C 84 26, 50 10, 26 32 C 8 50, 6 70, 12 88"]}
  />
);

/** Horizontal curly brace, opening downwards. */
export const Brace = ({ className, delay, strokeWidth }: P) => (
  <Doodle
    stretch
    delay={delay}
    strokeWidth={strokeWidth}
    viewBox="0 0 300 30"
    className={className}
    paths={["M 4 4 C 4 16, 20 16, 80 16 C 130 16, 146 16, 150 28 C 154 16, 170 16, 220 16 C 280 16, 296 16, 296 4"]}
  />
);

export const Smiley = ({ className, delay, strokeWidth = 1.8 }: P) => (
  <Doodle
    delay={delay}
    strokeWidth={strokeWidth}
    viewBox="0 0 40 40"
    className={className}
    paths={[
      "M20 3 C 30 3, 37 10, 37 20 C 37 30, 30 37, 20 37 C 10 37, 3 30, 3 20 C 3 10, 10 3, 21 3",
      "M14 15 L14 18",
      "M26 15 L26 18",
      "M12 24 C 16 30, 24 30, 28 24",
    ]}
  />
);

export const Heart = ({ className, delay, strokeWidth = 1.8 }: P) => (
  <Doodle
    delay={delay}
    strokeWidth={strokeWidth}
    viewBox="0 0 40 36"
    className={className}
    paths={["M20 33 C 8 24, 2 17, 3 10 C 4 3, 14 0, 20 9 C 26 0, 37 3, 37 11 C 37 18, 30 25, 20 33 Z"]}
  />
);

/** Line-drawn laptop with </> on screen: stands in for a portrait photo. */
export const Laptop = ({ className, delay, strokeWidth = 1.8 }: P) => (
  <Doodle
    delay={delay}
    duration={1.1}
    strokeWidth={strokeWidth}
    viewBox="0 0 120 90"
    className={className}
    paths={[
      "M 22 13 C 50 11, 80 12, 98 12 C 99 30, 98 48, 98 62 C 70 63, 45 62, 22 62 C 21 45, 21 28, 22 13 Z",
      "M 8 70 C 45 69, 80 69, 112 70 L 104 80 C 75 81, 45 81, 16 80 Z",
      "M 46 29 L 37 37 L 46 45",
      "M 74 29 L 83 37 L 74 45",
      "M 64 27 L 56 47",
    ]}
  />
);

/** Handwritten note in the doodle colour. */
export function Note({
  children,
  className,
  rotate = -3,
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  as?: "span" | "p" | "div";
}) {
  return (
    <Tag className={cn("hand inline-block text-xl sm:text-2xl", className)} style={{ rotate: `${rotate}deg` }}>
      {children}
    </Tag>
  );
}
