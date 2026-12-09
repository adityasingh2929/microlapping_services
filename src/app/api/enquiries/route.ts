import { PRODUCTS } from "@/lib/products";
import { Resend } from "resend";
import { validateEnquiryPayload, type ValidatedEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;
const noStoreHeaders = { "Cache-Control": "no-store" };

function json(body: object, status: number) {
  return Response.json(body, { status, headers: noStoreHeaders });
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

function singleLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function formatEnquiry(enquiry: ValidatedEnquiry) {
  const type =
    enquiry.enquiryType === "machine-specific-quote"
      ? "Machine-specific quote"
      : "General enquiry";

  return [
    "Type: " + type,
    "Name: " + enquiry.name,
    "Company: " + (enquiry.company ?? "Not supplied"),
    "Email: " + enquiry.email,
    "Phone: " + (enquiry.phone ?? "Not supplied"),
    "Machine / application: " +
      (enquiry.machineApplication ?? "Not supplied"),
    "",
    "Quantity: " + (enquiry.quantity ?? "Not supplied"),
    "Preferred contact: " + (enquiry.preferredContact ?? "No preference"),
    "Selected products:",
    ...(enquiry.items?.map(item => `${PRODUCTS.find(product => product.id === item.id)!.name} [${item.id}] — Quantity: ${item.quantity}`) ?? ["None selected"]),
    "",
    "Requirements:",
    enquiry.requirements ?? "Not supplied",
    "",
    "Consent to contact: Yes",
  ].join("\n");
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return json({ ok: false, error: "INVALID_REQUEST" }, 403);
  }

  const contentType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return json({ ok: false, error: "INVALID_REQUEST" }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: "INVALID_REQUEST" }, 413);
  }

  let input: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) {
      return json({ ok: false, error: "INVALID_REQUEST" }, 413);
    }
    input = JSON.parse(body);
  } catch {
    return json({ ok: false, error: "INVALID_REQUEST" }, 400);
  }

  const validated = validateEnquiryPayload(input);
  if (!validated.ok) {
    return json(
      { ok: false, error: "VALIDATION_FAILED", fieldErrors: validated.errors },
      400
    );
  }

  if (validated.data.honeypot) {
    return json({ ok: false, error: "INVALID_REQUEST" }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const recipient = process.env.QUOTE_EMAIL || process.env.ENQUIRY_RECIPIENT_EMAIL;
  if (!apiKey || !from || !recipient) {
    console.error("[enquiries] Email delivery is not configured.");
    return json({ ok: false, error: "DELIVERY_UNAVAILABLE" }, 503);
  }

  const idempotencyKey = request.headers.get("idempotency-key");
  if (!idempotencyKey || !/^[a-f0-9-]{36}$/i.test(idempotencyKey)) {
    return json({ ok: false, error: "INVALID_REQUEST" }, 400);
  }

  const subjectDetail = validated.data.machineApplication
    ? " — " + singleLine(validated.data.machineApplication)
    : "";
  const subject =
    (validated.data.enquiryType === "machine-specific-quote"
      ? "Machine quote request"
      : "Website enquiry") + subjectDetail;

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: recipient,
      replyTo: validated.data.email,
      subject,
      text: formatEnquiry(validated.data),
    }, { idempotencyKey: `enquiry/${idempotencyKey}` });

    if (error || !data?.id) {
      console.error("[enquiries] Resend did not accept the enquiry.");
      return json({ ok: false, error: "DELIVERY_FAILED" }, 502);
    }

    return json({ ok: true }, 200);
  } catch {
    console.error("[enquiries] Email delivery failed unexpectedly.");
    return json({ ok: false, error: "DELIVERY_FAILED" }, 502);
  }
}
