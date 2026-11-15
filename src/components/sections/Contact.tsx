"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Send } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { budgets, projectTypes } from "@/lib/validations";
import { siteConfig } from "@/config/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const initial: ContactState = { status: "idle" };

export function Contact() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const err = (f: string) => state.fieldErrors?.[f]?.[0];

  return (
    <Section id="contact">
      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-6 sm:p-12">
        <div aria-hidden className="absolute -top-32 -right-32 size-96 rounded-full bg-accent/20 blur-[100px]" />
        <div className="relative grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading
              center={false}
              eyebrow="Let's talk"
              title={<>Ready to build something <span className="text-gradient">great?</span></>}
              description="Tell me about your project and I'll get back to you within 24 hours with ideas and a free, no-obligation quote."
            />
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-accent" />
                <a href={`mailto:${siteConfig.email}`} className="hover:underline">{siteConfig.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-accent" /> {siteConfig.location}
              </li>
            </ul>
          </div>

          <form ref={formRef} action={action} noValidate className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            <Field label="Name" name="name" error={err("name")} autoComplete="name" required />
            <Field label="Email" name="email" type="email" error={err("email")} autoComplete="email" required />
            <Field label="Company (optional)" name="company" error={err("company")} autoComplete="organization" className="sm:col-span-2" />
            <Select label="Project type" name="projectType" options={projectTypes} error={err("projectType")} />
            <Select label="Budget" name="budget" options={budgets} error={err("budget")} />
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Project details</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                aria-invalid={!!err("message")}
                aria-describedby={err("message") ? "message-error" : undefined}
                placeholder="What are you building, who is it for, and when do you need it?"
                className={inputCls(!!err("message"))}
              />
              {err("message") && <p id="message-error" className="mt-1 text-sm text-rose-500">{err("message")}</p>}
            </div>
            {/* Honeypot */}
            <div aria-hidden className="absolute -left-[9999px]">
              <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 font-medium text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                {pending ? "Sending…" : "Send message"}
              </button>
              <p
                role="status"
                aria-live="polite"
                className={cn("text-sm", state.status === "success" ? "text-emerald-500" : "text-rose-500")}
              >
                {state.status === "success" && <CheckCircle2 className="mr-1 inline size-4" />}
                {state.message}
              </p>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}

const inputCls = (invalid: boolean) =>
  cn(
    "w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-[var(--ring)]",
    invalid ? "border-rose-500" : "border-border",
  );

function Field({
  label,
  name,
  error,
  className,
  ...props
}: { label: string; name: string; error?: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputCls(!!error)}
        {...props}
      />
      {error && <p id={`${name}-error`} className="mt-1 text-sm text-rose-500">{error}</p>}
    </div>
  );
}

function Select({ label, name, options, error }: { label: string; name: string; options: readonly string[]; error?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}</label>
      <select
        id={name}
        name={name}
        defaultValue=""
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputCls(!!error)}
      >
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {error && <p id={`${name}-error`} className="mt-1 text-sm text-rose-500">{error}</p>}
    </div>
  );
}
