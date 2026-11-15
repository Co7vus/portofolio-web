import { Plus } from "lucide-react";
import { faqs } from "@/data/content";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Native <details> accordion — accessible and works without JavaScript. */
export function FAQ() {
  return (
    <Section id="faq" className="max-w-3xl">
      <SectionHeading eyebrow="FAQ" title="Questions, answered" />
      <div className="divide-y divide-border rounded-2xl border border-border bg-card">
        {faqs.map((f) => (
          <details key={f.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium">
              {f.q}
              <Plus className="size-5 shrink-0 text-muted transition group-open:rotate-45 group-open:text-accent" />
            </summary>
            <p className="pb-5 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
