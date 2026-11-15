"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { stats } from "@/data/content";
import { Counter } from "@/components/ui/primitives";

const words = ["websites", "web apps", "online stores", "landing pages"];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
        };

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-44 sm:pb-28">
      {/* Background */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 size-[42rem] -translate-x-1/2 animate-float rounded-full bg-accent/25 blur-[120px]" />
      <div aria-hidden className="absolute top-40 right-0 -z-10 size-[28rem] animate-float rounded-full bg-accent-2/20 blur-[120px] [animation-delay:-4s]" />

      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <motion.div {...fade(0)} className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {siteConfig.availability}
        </motion.div>

        <motion.h1 {...fade(0.1)} className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-7xl">
          I build{" "}
          <RotatingWord />
          <br className="hidden sm:block" /> that grow your business.
        </motion.h1>

        <motion.p {...fade(0.2)} className="mx-auto mt-6 max-w-2xl text-lg text-muted text-pretty sm:text-xl">
          {siteConfig.tagline} Hi, I&apos;m {siteConfig.name} — a {siteConfig.role.toLowerCase()} focused on
          speed, design and results.
        </motion.p>

        <motion.div {...fade(0.3)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 font-medium text-white shadow-lg shadow-accent/25 transition hover:shadow-xl hover:shadow-accent/40"
          >
            <Sparkles className="size-4" />
            See my work
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 font-medium backdrop-blur transition hover:border-accent"
          >
            What I offer
          </Link>
        </motion.div>

        <motion.dl {...fade(0.45)} className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-background/80 px-4 py-6 backdrop-blur">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

/**
 * Cycles through `words`, one at a time. A word is always on screen: the
 * next word only animates in after the previous one has left. The longest
 * word reserves the width so the headline never jumps around.
 */
function RotatingWord() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2500);
    return () => clearInterval(id);
  }, [reduce]);

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <span className="relative inline-grid text-left align-bottom">
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        {longest}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          aria-hidden
          className="text-gradient col-start-1 row-start-1 text-center"
          initial={{ opacity: 0, y: "0.4em" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-0.4em" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">websites, web apps, online stores and landing pages</span>
    </span>
  );
}
