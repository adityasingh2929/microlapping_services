"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { ContactOptions } from "./ContactCTA";
import { trackContact } from "@/lib/analytics";
import { RANGE_MACHINES } from "@/lib/showcase";
import { validateEnquiryPayload, type EnquiryPayload, type EnquiryType } from "@/lib/enquiry";

const FIELDS = [
  { id: "name", label: "Full Name", type: "text", autoComplete: "name" },
  { id: "company", label: "Company", type: "text", autoComplete: "organization" },
  { id: "email", label: "Email", type: "email", autoComplete: "email" },
  { id: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
] as const;

/**
 * DOM ids for the form controls are namespaced so they cannot collide with the
 * page's section anchors — `id="company"` previously clashed with the #company
 * section, which silently broke this field's label association. The submitted
 * `name` attributes are deliberately NOT namespaced, so the payload keys are
 * unchanged.
 *
 * The PROOF_STATS rail that used to close this section is gone. The official
 * About Us page now supports 2002, but the old "20+ Export Countries" figure
 * remains unsupported. Trust is carried by sections 06-09 instead; no new
 * statistics replaced the removed rail.
 */
const fieldDomId = (id: string) => `quote-${id}`;

export default function Quote() {
  const root = useRef<HTMLElement>(null);
  const pending = useRef(false);
  const attempt = useRef({ body: "", key: "" });
  const started = useRef(false);
  const [errorMessage, setErrorMessage] = useState("");
  const application = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [selectedMachine, setSelectedMachine] = useState("");
  const [enquiryType, setEnquiryType] =
    useState<EnquiryType>("general-enquiry");

  useEffect(() => {
    const onMachineSelected = (event: Event) => {
      if (pending.current) return;
      const machine = (event as CustomEvent<string>).detail;
      setSelectedMachine(machine);
      setEnquiryType("machine-specific-quote");
      setStatus("idle");
      window.setTimeout(() => application.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener("amardeep:quote-machine", onMachineSelected);
    return () => window.removeEventListener("amardeep:quote-machine", onMachineSelected);
  }, []);

  const submitEnquiry = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current || status === "success") return;

    const fields = new FormData(event.currentTarget);
    const optionalText = (name: string) => {
      const value = fields.get(name);
      return typeof value === "string" && value.trim() ? value : undefined;
    };

    if (fields.get("consent") !== "on") {
      setStatus("error");
      return;
    }

    const payload: EnquiryPayload = {
      name: String(fields.get("name") ?? ""),
      ...(optionalText("company")
        ? { company: optionalText("company") }
        : {}),
      email: String(fields.get("email") ?? ""),
      phone: String(fields.get("phone") ?? ""),
      ...(optionalText("application")
        ? { machineApplication: optionalText("application") }
        : {}),
      requirements: String(fields.get("requirements") ?? ""),
      quantity: optionalText("quantity"),
      preferredContact: optionalText("preferredContact"),
      consent: true,
      enquiryType: selectedMachine.trim() ? "machine-specific-quote" : enquiryType,
      ...(optionalText("honeypot")
        ? { honeypot: optionalText("honeypot") }
        : {}),
    };

    const validation = validateEnquiryPayload(payload);
    if (!validation.ok) {
      setErrorMessage(Object.entries(validation.errors).map(([field, message]) => `${field === "requirements" ? "Requirements" : field}: ${message}`).join(" "));
      setStatus("error");
      const first = Object.keys(validation.errors)[0];
      const control = event.currentTarget.elements.namedItem(first);
      if (control instanceof HTMLElement) control.focus();
      return;
    }
    const body = JSON.stringify(validation.data);
    if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };
    pending.current = true;
    setErrorMessage("");
    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key },
        body,
        signal: AbortSignal.timeout(20000),
      });
      const result: unknown = await response.json().catch(() => null);
      const accepted =
        response.ok &&
        typeof result === "object" &&
        result !== null &&
        "ok" in result &&
        result.ok === true;
      if (accepted) trackContact("quote_form_submitted", selectedMachine || undefined);
      else setErrorMessage(response.status === 503
        ? "Online enquiries are temporarily unavailable. Please email or call us using the contact options beside this form."
        : "We could not confirm your request. Please retry or email us. Your details have been kept.");
      setStatus(accepted ? "success" : "error");
    } catch {
      setErrorMessage("We could not confirm delivery. Check your connection and retry, or email us. Your details have been kept.");
      setStatus("error");
    } finally {
      pending.current = false;
    }
  };

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".quote-bg",
          { yPercent: -4, scale: 1.12 },
          {
            yPercent: -16,
            scale: 1.2,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.8,
            },
          }
        );
        gsap.fromTo(
          ".quote-copy > *",
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 1.25,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 65%" },
          }
        );
        gsap.fromTo(
          ".quote-form",
          { opacity: 0, y: 56, rotateX: 5, transformPerspective: 1000 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 60%" },
          }
        );
        gsap.to(".quote-copy, .quote-form", {
          y: -38,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "bottom 52%",
            end: "bottom top",
            scrub: 1.7,
          },
        });
        gsap.fromTo(
          ".quote-scan",
          { xPercent: -120, opacity: 0 },
          {
            xPercent: 220,
            opacity: 0.38,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.9,
            },
          }
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="quote" aria-labelledby="quote-title" className="relative">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 will-anim">
          <Image
            src="/images/quote-workshop.jpg"
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="quote-bg img-mono scale-110 object-cover"
          />
          <div
            className="ambient-glow h-[70vh] w-[70vh]"
            style={{ left: "4%", top: "8%" }}
            aria-hidden
          />
          <div
            className="ambient-glow h-[52vh] w-[52vh]"
            style={{ right: "2%", bottom: "-6%", animationDelay: "-14s" }}
            aria-hidden
          />
          <div className="quote-scan absolute inset-y-0 left-0 w-1/3" aria-hidden />
          <div className="quote-overlay absolute inset-0" />
        </div>

        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-12 px-5 py-24 md:px-16 lg:flex-row lg:justify-between lg:py-28">
          {/* Copy */}
          <div className="quote-copy max-w-[420px]">
            <p className="mono-label text-xs tracking-[0.2em] text-amber">
              10 — REQUEST A QUOTE
            </p>
            <h2
              id="quote-title"
              className="mt-5 text-4xl font-semibold leading-[1.1] tracking-[-0.01em] md:text-[42px]"
            >
              TELL US
              <br />
              WHAT YOU NEED.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-dim">
              Tell us about the part you want to finish, and what it is made
              from. We will come back to you.
            </p>
            <ContactOptions product={selectedMachine || undefined} />
          </div>

          {/* Form */}
          <form
            className="quote-form w-full max-w-[500px] rounded-[3px] bg-card p-5 sm:p-8 will-anim md:p-10"
            onFocus={() => { if (!started.current) { started.current = true; trackContact("quote_form_started", selectedMachine || undefined); } }}
            onSubmit={submitEnquiry}
            aria-busy={status === "submitting"}
          >
            <fieldset disabled={status === "submitting" || status === "success"} className="min-w-0">
            <h3 className="text-[22px] font-semibold text-card-ink">
              Request a Quote
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-card-dim">
              Fields marked * are required.
            </p>

            <div className="mt-6 grid gap-x-7 gap-y-5 sm:grid-cols-2">
              {FIELDS.map((f) => (
                <div key={f.id} className="field-underline pb-2.5">
                  <label
                    htmlFor={fieldDomId(f.id)}
                    className="mono-label block text-[11.5px] tracking-[0.15em] text-card-muted"
                  >
                    {f.label}{f.id !== "company" ? " *" : " (optional)"}
                  </label>
                  <input
                    id={fieldDomId(f.id)}
                    name={f.id}
                    type={f.type}
                    required={f.id !== "company"}
                    maxLength={f.id === "email" ? 254 : f.id === "phone" ? 40 : f.id === "company" ? 160 : 120}
                    autoComplete={f.autoComplete}
                    className="mt-1.5 w-full bg-transparent text-sm text-card-ink outline-none placeholder:text-card-muted/60"
                    placeholder=" "
                  />
                </div>
              ))}
            </div>

            <div className="field-underline mt-5 pb-2.5">
              <label
                htmlFor="application"
                className="mono-label block text-[11.5px] tracking-[0.15em] text-card-muted"
              >
                Product / Machine of Interest (optional)
              </label>
              <input
                id="application"
                name="application"
                type="text"
                maxLength={200}
                list="quote-products"
                ref={application}
                value={selectedMachine}
                onChange={(event) => setSelectedMachine(event.target.value)}
                className="mt-1.5 w-full bg-transparent text-sm text-card-ink outline-none"
                placeholder=" "
              />
            </div>

            <datalist id="quote-products">{RANGE_MACHINES.map(machine => <option key={machine.key} value={machine.name} />)}</datalist>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="field-underline pb-2.5">
                <label htmlFor="quote-quantity" className="block text-sm text-card-dim">Quantity (optional)</label>
                <input id="quote-quantity" name="quantity" type="number" min="1" max="999999" step="1" className="mt-2 w-full bg-transparent text-card-ink" />
              </div>
              <div className="field-underline pb-2.5">
                <label htmlFor="quote-preferred" className="block text-sm text-card-dim">Preferred contact (optional)</label>
                <select id="quote-preferred" name="preferredContact" className="mt-2 w-full bg-card text-card-ink">
                  <option value="">No preference</option><option value="email">Email</option><option value="phone">Phone</option><option value="whatsapp">WhatsApp</option>
                </select>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
            >
              <label htmlFor="quote-honeypot">Leave this field empty</label>
              <input
                id="quote-honeypot"
                name="honeypot"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="field-underline mt-5 pb-2.5">
              <label
                htmlFor="requirements"
                className="mono-label block text-[11.5px] tracking-[0.15em] text-card-muted"
              >
                Requirements * - Material, Finish, Tolerance
              </label>
              <textarea
                id="requirements"
                name="requirements"
                required
                maxLength={4000}
                rows={3}
                className="mt-1.5 w-full resize-none bg-transparent text-sm text-card-ink outline-none"
                placeholder=" "
              />
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                required
                className="h-3.5 w-3.5 appearance-none rounded-[2px] border border-card-muted bg-transparent checked:bg-card-ink checked:hover:bg-card-ink focus-visible:outline-amber indeterminate:bg-card-ink"
              />
              <label htmlFor="consent" className="text-[12px] text-card-dim">
                I agree to be contacted about this enquiry.
              </label>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={status === "submitting" || status === "success"}
                className="cta-primary flex w-[200px] items-center justify-center gap-2.5 rounded-full bg-amber px-6 py-3 text-[12px] font-semibold tracking-[0.15em] text-bg disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "success" ? (
                  <>
                    REQUEST RECEIVED
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      aria-hidden
                      className="shrink-0"
                    >
                      <path
                        className="check-draw"
                        d="M4 12.5 10 18.5 20 6.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                ) : status === "submitting" ? (
                  "SENDING REQUEST"
                ) : (
                  <>
                    REQUEST QUOTE
                    <ArrowRight size={13} aria-hidden className="cta-arrow" />
                  </>
                )}
              </button>
            </div>
            </fieldset>
            {status === "success" && <button type="button" className="mt-4 min-h-11 text-sm text-card-ink underline" onClick={() => {
              setStatus("idle"); attempt.current = { body: "", key: "" }; started.current = false;
            }}>Start another enquiry</button>}
            {status === "success" && (
              <p role="status" className="mt-3 text-right text-[12px] text-card-dim">
                Thank you. Your enquiry has been received. Our team will get back to you shortly.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="mt-3 text-right text-[12px] text-[#8f342b]">
                {errorMessage || "Please complete the required fields."}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
