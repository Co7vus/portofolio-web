"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validations";
import { siteConfig } from "@/config/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<string, string[]>>;
};

// Simple in-memory rate limiter (per server instance). Swap for Upstash/Redis in multi-instance production.
const hits = new Map<string, { count: number; reset: number }>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;
  // Honeypot tripped — pretend success so bots learn nothing.
  if (data.website) return { status: "success", message: "Thanks! I'll be in touch shortly." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many messages. Please try again in a few minutes." };
  }

  const subject = `New project enquiry: ${data.projectType} (${data.budget}) — ${data.name}`;
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "-"}`,
    `Project type: ${data.projectType}`,
    `Budget: ${data.budget}`,
    "",
    data.message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Dev fallback: no email provider configured, log to the server console.
    console.info("[contact] RESEND_API_KEY not set — logging enquiry instead:\n" + text);
    return { status: "success", message: "Thanks! Your message was received — I'll reply within 24 hours." };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL ?? siteConfig.email,
      replyTo: data.email,
      subject,
      text,
    });
    if (error) throw new Error(error.message);
    return { status: "success", message: "Thanks! Your message was sent — I'll reply within 24 hours." };
  } catch (err) {
    console.error("[contact] send failed", err);
    return {
      status: "error",
      message: `Something went wrong sending your message. Please email me directly at ${siteConfig.email}.`,
    };
  }
}
