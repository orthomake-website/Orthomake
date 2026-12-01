/**
 * Cloudflare Turnstile: a free, privacy-friendly check that a form was sent
 * by a person and not a spam bot. No puzzles for most visitors.
 *
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY  shown in the page (safe to be public)
 *   TURNSTILE_SECRET_KEY            server only
 *
 * If the secret key isn't set (for example on your own computer), the check
 * is skipped. Set both keys before launch.
 */

export function turnstileEnabled() {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

export async function verifyTurnstile(token: string | null, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  if (!response.ok) return false;

  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}
