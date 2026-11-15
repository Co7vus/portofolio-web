import Link from "next/link";
import { Check } from "lucide-react";
import { pricing } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <Section id="pricing">
      <SectionHeading
        eyebrow="Pricing"
        title={<>Transparent, <span className="text-gradient">fixed-price</span> packages</>}
        description="No hourly surprises. You get a fixed quote before any work begins."
      />
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {pricing.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.08}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-3xl border bg-card p-8",
                plan.featured ? "border-accent shadow-2xl shadow-accent/20" : "border-border",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-4 text-4xl font-semibold tracking-tight">{plan.price}</p>
              <p className="mt-3 text-muted">{plan.description}</p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm">
                    <Check className="size-5 shrink-0 text-accent-2" /> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="#contact"
                className={cn(
                  "mt-8 rounded-full px-6 py-3 text-center font-medium transition",
                  plan.featured
                    ? "bg-gradient-to-r from-accent to-accent-2 text-white hover:opacity-90"
                    : "border border-border hover:border-accent",
                )}
              >
                Get started
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
