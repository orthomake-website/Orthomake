import { EmailNotConfiguredError, buildEmailText, emailIsConfigured, sendContactEmail } from "@/lib/email";
import { site } from "@/lib/site";
import { verifyTurnstile } from "@/lib/turnstile";
import { contactSchema, type ContactField, type ContactResponse } from "@/lib/validation";

const MAX_BODY_BYTES = 20_000;

const callUs = `Please call us on ${site.phone.display} instead.`;

function json(body: ContactResponse, status = 200) {
  return Response.json(body, { status });
}

/**
 * Receives the contact form. Steps:
 * 1. Reject oversized requests.
 * 2. Quietly accept and drop anything that filled the hidden "website"
 *    field, which only bots see.
 * 3. Check the fields with the shared Zod schema.
 * 4. Check Cloudflare Turnstile, if it's configured.
 * 5. Email the request to the clinic.
 *
 * Nothing is stored: the request exists only in the email the clinic receives.
 */
export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return json({ ok: false, message: "That message is too long to send." }, 413);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, message: `We couldn't read the form. ${callUs}` }, 400);
  }

  // Honeypot: real visitors never see or fill this field.
  if (String(form.get("website") ?? "").trim() !== "") {
    return json({ ok: true });
  }

  const parsed = contactSchema.safeParse({
    name: form.get("name") ?? undefined,
    phone: form.get("phone") ?? undefined,
    email: form.get("email") ?? undefined,
    role: form.get("role") ?? undefined,
    bestTime: form.get("bestTime") ?? undefined,
    message: form.get("message") ?? undefined,
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField | undefined;
      if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return json({ ok: false, message: "Please check the highlighted fields.", fieldErrors }, 422);
  }

  const token = form.get("cf-turnstile-response");
  const ip = request.headers.get("cf-connecting-ip");
  const human = await verifyTurnstile(typeof token === "string" ? token : null, ip);
  if (!human) {
    return json(
      { ok: false, message: `We couldn't confirm the form was sent by a person. Please try again, or call us on ${site.phone.display}.` },
      400,
    );
  }

  // On your own computer, without email keys, print the request instead.
  if (!emailIsConfigured() && process.env.NODE_ENV !== "production") {
    console.info(`\n[contact form] Email not configured, so here is the request:\n\n${buildEmailText(parsed.data)}\n`);
    return json({ ok: true });
  }

  try {
    await sendContactEmail(parsed.data);
    return json({ ok: true });
  } catch (error) {
    if (error instanceof EmailNotConfiguredError) {
      console.error("[contact form] Email is not configured in production.");
      return json({ ok: false, message: `The form isn't working right now. ${callUs}` }, 503);
    }
    console.error("[contact form] Sending failed:", error);
    return json({ ok: false, message: `Your request didn't send. ${callUs}` }, 502);
  }
}
