import { z } from "zod";

export const budgets = ["< $1k", "$1k – $3k", "$3k – $7k", "$7k+"] as const;
export const projectTypes = [
  "Business website",
  "E-commerce store",
  "Web application",
  "Landing page",
  "Redesign",
  "Other",
] as const;

/** Shared schema — used by the client form and re-validated on the server. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email"),
  company: z.string().trim().max(100).optional().or(z.literal("")),
  projectType: z.enum(projectTypes, { message: "Choose a project type" }),
  budget: z.enum(budgets, { message: "Choose a budget range" }),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more (20+ characters)")
    .max(5000),
  // Honeypot: real users never fill this hidden field.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
