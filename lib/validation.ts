import { z } from "zod";

/** Who is getting in touch. Keep in sync with the options in ContactForm. */
export const contactRoles = [
  { value: "new-patient", label: "A new patient" },
  { value: "existing-patient", label: "An existing patient" },
  { value: "family", label: "A family member or caregiver" },
  { value: "clinician", label: "A referring clinician" },
] as const;

export const bestTimes = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "any", label: "Any time" },
] as const;

const roleValues = contactRoles.map((r) => r.value) as [string, ...string[]];
const timeValues = bestTimes.map((t) => t.value) as [string, ...string[]];

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters.`)
    .optional()
    .transform((value) => (value ? value : undefined));

/**
 * The contact form's fields. The same schema checks the data on the server,
 * so a browser can't skip it.
 */
export const contactSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Please keep your name under 100 characters."),
  phone: z
    .string({ error: "Please enter a phone number so we can call you back." })
    .trim()
    .min(1, "Please enter a phone number so we can call you back.")
    .max(30, "That phone number looks too long.")
    .regex(/^[0-9+().\-\s]*[0-9][0-9+().\-\s]*$/, "Please enter a phone number using numbers only.")
    .refine((value) => value.replace(/\D/g, "").length >= 7, "That phone number looks too short."),
  email: z
    .union([z.literal(""), z.email("Please check your email address, or leave it blank.").max(200)])
    .optional()
    .transform((value) => (value ? value : undefined)),
  role: z.enum(roleValues, { error: "Please choose who you are." }),
  bestTime: z
    .union([z.literal(""), z.enum(timeValues)])
    .optional()
    .transform((value) => (value ? value : undefined)),
  message: optionalText(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactField = keyof ContactInput;

export type ContactResponse =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Partial<Record<ContactField, string>> };

export function labelFor<T extends readonly { value: string; label: string }[]>(
  options: T,
  value: string | undefined,
) {
  return options.find((option) => option.value === value)?.label ?? value ?? "";
}
