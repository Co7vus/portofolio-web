"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  AppWindow,
  Code2,
  Compass,
  Gauge,
  LayoutTemplate,
  PenTool,
  Rocket,
  Search,
  ShoppingCart,
  Wrench,
} from "lucide-react";
import type { IconName } from "@/data/content";
import { cn } from "@/lib/utils";

/** Fades + slides children in when they enter the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

/** Animated number that counts up once visible. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, reduce]);

  return <span ref={ref}>0{suffix}</span>;
}

/** Thin gradient bar at the top of the page showing scroll progress. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-accent to-accent-2"
    />
  );
}

const icons: Record<IconName, React.ComponentType<{ className?: string }>> = {
  layout: LayoutTemplate,
  cart: ShoppingCart,
  app: AppWindow,
  gauge: Gauge,
  search: Search,
  wrench: Wrench,
  compass: Compass,
  pen: PenTool,
  code: Code2,
  rocket: Rocket,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const C = icons[name];
  return <C className={cn("size-5", className)} />;
}
