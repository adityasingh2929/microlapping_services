export type ContactEvent = "quote_form_started" | "quote_form_submitted" | "whatsapp_clicked" | "email_clicked" | "phone_clicked";
/** Connect a consent-aware analytics adapter to this event. Never include form PII. */
export function trackContact(name: ContactEvent, product?: string) {
  window.dispatchEvent(new CustomEvent("amardeep:conversion", {
    detail: { name, ...(product ? { product } : {}) },
  }));
}
