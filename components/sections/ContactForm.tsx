"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { bestTimes, contactRoles, type ContactField, type ContactResponse } from "@/lib/validation";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "error"; message: string; fieldErrors: Partial<Record<ContactField, string>> };

const inputClass =
  "w-full rounded-lg border-2 border-muted bg-white px-4 py-3 text-xl text-ink aria-[invalid=true]:border-red-700";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 font-bold text-red-800">
      <Icon name="alert" className="mt-0.5 size-6" />
      <span>{message}</span>
    </p>
  );
}

export function ContactForm({ responseTime }: { responseTime?: string | null }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const fieldErrors = status.state === "error" ? status.fieldErrors : {};

  // After a reply arrives, move keyboard focus to what changed: the thank-you
  // message, the first field with a problem, or the error summary.
  useEffect(() => {
    if (status.state === "sent") {
      statusRef.current?.focus();
    } else if (status.state === "error") {
      const firstInvalid = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
      (firstInvalid ?? statusRef.current)?.focus();
    }
  }, [status]);

  function describedBy(field: ContactField, hintId?: string) {
    const ids = [hintId, fieldErrors[field] ? `${field}-error` : undefined].filter(Boolean);
    return ids.length ? ids.join(" ") : undefined;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ state: "sending" });

    let result: ContactResponse;
    try {
      const response = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      result = (await response.json()) as ContactResponse;
    } catch {
      result = {
        ok: false,
        message: `We couldn't reach the clinic's server. Please call us on ${site.phone.display}.`,
      };
    }

    if (result.ok) {
      form.reset();
      setStatus({ state: "sent" });
      return;
    }

    setStatus({ state: "error", message: result.message, fieldErrors: result.fieldErrors ?? {} });
    // Reset Turnstile so the visitor can try again with a fresh check.
    (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
  }

  if (status.state === "sent") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border-2 border-brand bg-mist p-8 focus:outline-none"
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-white">
            <Icon name="check" className="size-7" strokeWidth={3} />
          </span>
          <div>
            <h3 className="text-2xl">Thank you. Your request has been sent.</h3>
            <p className="mt-3">
              We will call you back{responseTime ? ` within ${responseTime}` : " as soon as we can"}. If you
              need us sooner, please call{" "}
              <a href={site.phone.href} className="font-bold text-brand underline">
                {site.phone.display}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setStatus({ state: "idle" })}
              className="mt-5 font-bold text-brand underline"
            >
              Send another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-7">
      {turnstileSiteKey ? (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      ) : null}

      <div ref={statusRef} tabIndex={-1} className="empty:hidden focus:outline-none">
        {status.state === "error" ? (
          <div role="alert" className="flex items-start gap-3 rounded-xl border-2 border-red-700 bg-red-50 p-5 font-bold text-red-900">
            <Icon name="alert" className="mt-0.5 size-6" />
            <p>{status.message}</p>
          </div>
        ) : null}
      </div>

      <p className="text-lg text-muted">All fields are required unless marked optional.</p>

      <div>
        <label htmlFor="name" className="mb-2 block font-bold">
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          aria-invalid={fieldErrors.name ? true : undefined}
          aria-describedby={describedBy("name")}
          className={inputClass}
        />
        <FieldError id="name-error" message={fieldErrors.name} />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block font-bold">
          Phone number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          maxLength={30}
          aria-invalid={fieldErrors.phone ? true : undefined}
          aria-describedby={describedBy("phone", "phone-hint")}
          className={inputClass}
        />
        <p id="phone-hint" className="mt-2 text-lg text-muted">
          We will use this to call you back.
        </p>
        <FieldError id="phone-error" message={fieldErrors.phone} />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-bold">
          Email <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          aria-invalid={fieldErrors.email ? true : undefined}
          aria-describedby={describedBy("email")}
          className={inputClass}
        />
        <FieldError id="email-error" message={fieldErrors.email} />
      </div>

      <fieldset aria-describedby={fieldErrors.role ? "role-error" : undefined}>
        <legend className="mb-3 font-bold">I am</legend>
        <div className="flex flex-col gap-3">
          {contactRoles.map((role, index) => (
            <label
              key={role.value}
              className="flex min-h-14 cursor-pointer items-center gap-4 rounded-lg border-2 border-line px-4 has-checked:border-brand has-checked:bg-mist"
            >
              <input
                type="radio"
                name="role"
                value={role.value}
                required
                defaultChecked={index === 0}
                className="size-6 accent-brand"
              />
              <span>{role.label}</span>
            </label>
          ))}
        </div>
        <FieldError id="role-error" message={fieldErrors.role} />
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-bold">
          Best time to call <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-3">
          {bestTimes.map((time) => (
            <label
              key={time.value}
              className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border-2 border-line px-4 has-checked:border-brand has-checked:bg-mist"
            >
              <input type="radio" name="bestTime" value={time.value} className="size-6 accent-brand" />
              <span>{time.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="mb-2 block font-bold">
          How can we help? <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={2000}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={describedBy("message", "message-hint")}
          className={inputClass}
        />
        <p id="message-hint" className="mt-2 text-lg text-muted">
          Please don&apos;t include detailed medical information. We will talk about that with you by phone.
        </p>
        <FieldError id="message-error" message={fieldErrors.message} />
      </div>

      {/* Honeypot: hidden from people and screen readers, filled only by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {turnstileSiteKey ? <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-theme="light" /> : null}

      <div>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border-2 border-brand bg-brand px-8 py-3 text-xl font-bold text-white hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === "sending" ? "Sending…" : "Send request"}
        </button>
        <p className="mt-4 text-lg text-muted">
          We only use these details to reply to you. See our{" "}
          <Link href="/privacy" className="text-brand underline">
            privacy notice
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
