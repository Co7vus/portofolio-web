"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

/** Floating paper "pill" navbar that sits on top of both paper and ink bands. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [name, tld] = siteConfig.brand.split(".");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "band-paper mx-auto max-w-6xl rounded-[1.75rem] border transition-all duration-300",
          scrolled || open ? "border-border shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)]" : "border-transparent",
        )}
      >
        <nav className="flex h-14 items-center justify-between pr-2 pl-5 sm:pl-6" aria-label="Main">
          <Link href="/" className="flex items-baseline gap-0.5" aria-label={`${siteConfig.brand}: home`}>
            <span className="display text-2xl leading-none">{name}</span>
            <span className="hand text-xl font-bold">.{tld ?? "dev"}</span>
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={`/${item.href}`}
                  className="text-sm text-muted underline-offset-[6px] transition hover:text-foreground hover:underline hover:decoration-doodle hover:decoration-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/#work"
              className="hidden rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-85 sm:inline-block"
            >
              View my work
            </Link>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-border md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden px-5 md:hidden"
            >
              {siteConfig.nav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 border-t border-border py-3"
                  >
                    <span className="hand text-lg">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-2xl">{item.label}</span>
                  </Link>
                </li>
              ))}
              <li className="h-3" />
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
