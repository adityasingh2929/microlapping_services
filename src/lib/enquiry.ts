export const ENQUIRY_TYPES = [
  "general-enquiry",
  "machine-specific-quote",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export interface EnquiryPayload {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  machineApplication?: string;
  requirements?: string;
  consent: true;
  enquiryType: EnquiryType;
  honeypot?: string;
}

export interface ValidatedEnquiry extends EnquiryPayload {
  name: string;
  email: string;
  consent: true;
}

export type EnquiryField = keyof EnquiryPayload | "payload";

export type EnquiryValidationResult =
  | { ok: true; data: ValidatedEnquiry }
  | { ok: false; errors: Partial<Record<EnquiryField, string>> };

const LIMITS = {
  name: 120,
  company: 160,
  email: 254,
  phone: 40,
  machineApplication: 200,
  requirements: 4000,
  honeypot: 200,
} as const;

const ALLOWED_KEYS = new Set<keyof EnquiryPayload>([
  "name",
  "company",
  "email",
  "phone",
  "machineApplication",
  "requirements",
  "consent",
  "enquiryType",
  "honeypot",
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(
  source: Record<string, unknown>,
  field: keyof typeof LIMITS,
  required: boolean,
  errors: Partial<Record<EnquiryField, string>>
) {
  const value = source[field];

  if (value === undefined) {
    if (required) errors[field] = "This field is required.";
    return undefined;
  }

  if (typeof value !== "string") {
    errors[field] = "This field must be text.";
    return undefined;
  }

  const trimmed = value.trim();
  if (required && trimmed.length === 0) {
    errors[field] = "This field is required.";
    return undefined;
  }

  if (trimmed.length > LIMITS[field]) {
    errors[field] =
      "This field must be " + LIMITS[field] + " characters or fewer.";
    return undefined;
  }

  return trimmed || undefined;
}

/** Normalize untrusted JSON before it can reach the email provider. */
export function validateEnquiryPayload(
  input: unknown
): EnquiryValidationResult {
  if (!isRecord(input)) {
    return { ok: false, errors: { payload: "Invalid enquiry payload." } };
  }

  const errors: Partial<Record<EnquiryField, string>> = {};
  for (const key of Object.keys(input)) {
    if (!ALLOWED_KEYS.has(key as keyof EnquiryPayload)) {
      errors.payload = "The enquiry contains unexpected fields.";
      break;
    }
  }

  const name = readText(input, "name", true, errors);
  const company = readText(input, "company", false, errors);
  const email = readText(input, "email", true, errors);
  const phone = readText(input, "phone", false, errors);
  const machineApplication = readText(
    input,
    "machineApplication",
    false,
    errors
  );
  const requirements = readText(input, "requirements", false, errors);
  const honeypot = readText(input, "honeypot", false, errors);

  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (input.consent !== true) {
    errors.consent = "Consent is required.";
  }

  if (
    typeof input.enquiryType !== "string" ||
    !ENQUIRY_TYPES.includes(input.enquiryType as EnquiryType)
  ) {
    errors.enquiryType = "Invalid enquiry type.";
  }

  if (Object.keys(errors).length > 0 || !name || !email) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      ...(company ? { company } : {}),
      email,
      ...(phone ? { phone } : {}),
      ...(machineApplication ? { machineApplication } : {}),
      ...(requirements ? { requirements } : {}),
      consent: true,
      enquiryType: input.enquiryType as EnquiryType,
      ...(honeypot ? { honeypot } : {}),
    },
  };
}
