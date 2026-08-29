"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import type { EnquiryPayload, EnquiryType } from "@/lib/enquiry";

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
 * The PROOF_STATS rail that used to close this section is gone. Two of its four
 * figures ("2002 Founded", "20+ Export Countries") were unverified, and trust is
 * now carried by sections 06-09 instead. It was removed rather than restated
 * with different numbers — no statistics replaced it.
 */
const fieldDomId = (id: string) => `quote-${id}`;

export default function Quote() {
  const root = useRef<HTMLElement>(null);
  const application = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [selectedMachine, setSelectedMachine] = useState("");
  const [enquiryType, setEnquiryType] =
    useState<EnquiryType>("general-enquiry");

  useEffect(() => {
    const onMachineSelected = (event: Event) => {
      const machine = (event as CustomEvent<string>).detail;
      setSelectedMachine(machine);
      setEnquiryType("machine-specific-quote");
      setStatus("idle");
      window.setTimeout(() => application.current?.focus(), 700);
    };
    window.addEventListener("amardeep:quote-machine", onMachineSelected);
    return () => window.removeEventListener("amardeep:quote-machine", onMachineSelected);
  }, []);

  const submitEnquiry = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting" || status === "success") return;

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
      ...(optionalText("phone") ? { phone: optionalText("phone") } : {}),
      ...(optionalText("application")
        ? { machineApplication: optionalText("application") }
        : {}),
      ...(optionalText("requirements")
        ? { requirements: optionalText("requirements") }
        : {}),
      consent: true,
      enquiryType,
      ...(optionalText("honeypot")
        ? { honeypot: optionalText("honeypot") }
        : {}),
    };

    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result: unknown = await response.json().catch(() => null);
      const accepted =
        response.ok &&
        typeof result === "object" &&
        result !== null &&
        "ok" in result &&
        result.ok === true;
      setStatus(accepted ? "success" : "error");
    } catch {
      setStatus("error");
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
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(18,18,18,0.95)_8%,rgba(18,18,18,0.65)_55%,rgba(18,18,18,0.8)_100%)]" />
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
          </div>

          {/* Form */}
          <form
            className="quote-form w-full max-w-[500px] rounded-[3px] bg-card p-8 will-anim md:p-10"
            onSubmit={submitEnquiry}
            aria-busy={status === "submitting"}
          >
            <h3 className="text-[22px] font-semibold text-card-ink">
              Request a Quote
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-card-dim">
              A few details are enough to start.
            </p>

            <div className="mt-6 grid gap-x-7 gap-y-5 sm:grid-cols-2">
              {FIELDS.map((f) => (
                <div key={f.id} className="field-underline pb-2.5">
                  <label
                    htmlFor={fieldDomId(f.id)}
                    className="mono-label block text-[11.5px] tracking-[0.15em] text-card-muted"
                  >
                    {f.label}
                  </label>
                  <input
                    id={fieldDomId(f.id)}
                    name={f.id}
                    type={f.type}
                    required={f.id === "name" || f.id === "email"}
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
                Machine / Application
              </label>
              <input
                id="application"
                name="application"
                type="text"
                ref={application}
                value={selectedMachine}
                onChange={(event) => setSelectedMachine(event.target.value)}
                className="mt-1.5 w-full bg-transparent text-sm text-card-ink outline-none"
                placeholder=" "
              />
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
                Requirements — Material, Finish, Tolerance
              </label>
              <textarea
                id="requirements"
                name="requirements"
                rows={2}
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
            {status === "success" && (
              <p role="status" className="mt-3 text-right text-[12px] text-card-dim">
                Thank you — we have your request.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="mt-3 text-right text-[12px] text-[#8f342b]">
                We could not send your request. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
