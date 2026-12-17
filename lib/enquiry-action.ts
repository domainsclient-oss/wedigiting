"use server";

import { z } from "zod";
import { enquirySchema, type EnquiryResult, type EnquiryValues } from "./enquiry-schema";

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  ENQUIRY DELIVERY: INTEGRATION POINT
 * ─────────────────────────────────────────────────────────────────────────────
 *  Wedigiting has no enquiry backend yet. This Server Action validates every
 *  submission on the server, then POSTs it as JSON to the endpoint configured
 *  in the server-only environment variables below. Until ENQUIRY_WEBHOOK_URL
 *  is set, it sends nothing and returns "not-configured", and the form tells
 *  the visitor plainly that their message was NOT sent (offering email and
 *  WhatsApp instead). It never pretends to have delivered anything.
 *
 *  Environment variables (server only: do NOT prefix with NEXT_PUBLIC_):
 *    ENQUIRY_WEBHOOK_URL    Required. Any HTTPS endpoint that accepts a JSON POST
 *                           and answers 2xx on success, e.g.
 *                             · Formspree        https://formspree.io/f/<form-id>
 *                             · Make / Zapier / n8n "catch webhook" URL
 *                             · your own API or CRM intake endpoint
 *    ENQUIRY_WEBHOOK_TOKEN  Optional. Sent as "Authorization: Bearer <token>"
 *                           for endpoints that require it.
 *
 *  JSON body sent:
 *    { source, submittedAt, name, email, company, projectType, message }
 *
 *  Before going live, also consider rate limiting at the host/CDN (this action
 *  is a public POST endpoint) and confirm someone monitors the receiving inbox.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Hidden "website" field: people never see it, many bots fill it in. */
const submissionSchema = enquirySchema.extend({ website: z.string().max(500).optional() });

export async function submitEnquiry(input: unknown): Promise<EnquiryResult> {
  const parsed = submissionSchema.safeParse(input);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof EnquiryValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && key in enquirySchema.shape && !(key in fieldErrors)) {
        fieldErrors[key as keyof EnquiryValues] = issue.message;
      }
    }
    return { status: "invalid", fieldErrors };
  }

  const { website, ...enquiry } = parsed.data;

  // Honeypot tripped: drop it quietly so the bot learns nothing.
  if (website) return { status: "sent" };

  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint) {
    console.warn("[enquiry] ENQUIRY_WEBHOOK_URL is not set; enquiry was not delivered.");
    return { status: "not-configured" };
  }

  const token = process.env.ENQUIRY_WEBHOOK_TOKEN;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        source: "wedigiting.com · Let's talk",
        submittedAt: new Date().toISOString(),
        ...enquiry,
        company: enquiry.company || null,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error(`[enquiry] Delivery endpoint answered ${res.status}.`);
      return { status: "failed" };
    }
    return { status: "sent" };
  } catch (error) {
    console.error("[enquiry] Delivery failed:", error instanceof Error ? error.message : error);
    return { status: "failed" };
  }
}
