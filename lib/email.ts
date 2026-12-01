import { site } from "@/lib/site";
import { bestTimes, contactRoles, labelFor, type ContactInput } from "@/lib/validation";

/**
 * Sends a contact-form request to the clinic through Resend's HTTP API.
 * Uses fetch directly instead of an SDK so it runs anywhere, including
 * Cloudflare Workers.
 *
 * Environment variables (set them in the hosting dashboard, never in git):
 *   RESEND_API_KEY       from resend.com, after verifying the clinic's domain
 *   CONTACT_TO_EMAIL     where requests go, e.g. info@orthomake.ca
 *   CONTACT_FROM_EMAIL   a sender on the verified domain,
 *                        e.g. "Orthomake website <website@orthomake.ca>"
 */

export class EmailNotConfiguredError extends Error {}

export function emailIsConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
}

export function buildEmailText(input: ContactInput) {
  const lines = [
    "New appointment request from the Orthomake website",
    "",
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Email: ${input.email ?? "(not given)"}`,
    `They are: ${labelFor(contactRoles, input.role)}`,
    `Best time to call: ${input.bestTime ? labelFor(bestTimes, input.bestTime) : "(not given)"}`,
    "",
    "Message:",
    input.message ?? "(none)",
    "",
    "Reply by calling them back. The visitor was asked not to include medical details in this form.",
  ];
  return lines.join("\n");
}

export async function sendContactEmail(input: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;

  if (!apiKey || !from) {
    throw new EmailNotConfiguredError("RESEND_API_KEY and CONTACT_FROM_EMAIL must be set.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Website request from ${input.name}`,
      text: buildEmailText(input),
      ...(input.email ? { reply_to: input.email } : {}),
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Resend returned ${response.status}: ${detail.slice(0, 300)}`);
  }
}
