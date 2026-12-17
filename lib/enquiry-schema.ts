import { z } from "zod";

/**
 * The home-page "Let's talk" enquiry. Shared by the client form (instant
 * feedback) and the Server Action (the check that actually counts).
 */

export const projectTypes = [
  "Search Engine Optimization",
  "Social Media Marketing",
  "Content Marketing",
  "Branding",
  "Video Making",
  "Graphics Designing",
  "Mobile App Development",
  "Website Development",
  "Analysis & Reporting",
  "Other",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(80, "That name looks a little long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(160, "That email address looks a little long.")
    .pipe(z.email("Please enter a valid email address.")),
  company: z.string().trim().max(120, "Please keep the company name under 120 characters."),
  projectType: z.enum(projectTypes, { error: "Please choose a project type." }),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more: at least 20 characters.")
    .max(2000, "Please keep your message under 2000 characters."),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryValues = z.output<typeof enquirySchema>;

export const MESSAGE_MAX = 2000;

/** What the Server Action reports back. Every state reflects a real outcome. */
export type EnquiryResult =
  | { status: "sent" }
  | { status: "invalid"; fieldErrors: Partial<Record<keyof EnquiryValues, string>> }
  /** No delivery endpoint is configured on the server: nothing was sent. */
  | { status: "not-configured" }
  /** The endpoint was reached but refused, or could not be reached. */
  | { status: "failed" };
