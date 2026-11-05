"use client";
import { createContext, useContext } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { contactHref, defaultContact, type CompanyContact } from "@/lib/contact";
import { trackContact } from "@/lib/analytics";

const ContactContext = createContext<CompanyContact>(defaultContact);

/** Outside the animated page sections so it stays attached to the viewport. */
export function FloatingWhatsApp() {
  const href = contactHref("whatsapp", useContext(ContactContext));
  const icon = (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
      <path d="M16 .8A15.1 15.1 0 0 0 3 23.6L.8 31.2l7.8-2A15.2 15.2 0 1 0 16 .8Zm0 27.6c-2.2 0-4.4-.6-6.3-1.7l-.5-.3-4.6 1.2 1.2-4.5-.3-.5A12.5 12.5 0 1 1 16 28.4Zm6.9-9.4c-.4-.2-2.2-1.1-2.5-1.2-.4-.1-.6-.2-.9.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2 0-.5-.1-.7l-1.1-2.6c-.3-.7-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.1 1.4 3.6 1.6 3.8c.2.3 2.7 4.1 6.5 5.7.9.4 1.6.6 2.2.8.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5Z" />
    </svg>
  );
  const className = "floating-whatsapp grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-[#082f19] shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber motion-reduce:transition-none";
  if (!href) return <button type="button" disabled className={className} aria-label="WhatsApp — number not configured yet" title="WhatsApp number not configured yet">{icon}</button>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}
    aria-label="Chat with us on WhatsApp (opens in a new tab)" title="Chat with us on WhatsApp"
    onClick={() => trackContact("whatsapp_clicked")}>
    {icon}
  </a>;
}

export function ContactProvider({ contact, children }: { contact: CompanyContact; children: React.ReactNode }) {
  return <ContactContext.Provider value={contact}>{children}</ContactContext.Provider>;
}
export function ContactCTA({ kind, product, className = "", children }: {
  kind: "whatsapp" | "email" | "phone"; product?: string; className?: string; children?: React.ReactNode;
}) {
  const href = contactHref(kind, useContext(ContactContext), product);
  const Icon = kind === "whatsapp" ? MessageCircle : kind === "email" ? Mail : Phone;
  const label = children ?? (kind === "whatsapp" ? "WhatsApp Us" : kind === "email" ? "Email Enquiry" : "Call Now");
  const style = `contact-cta inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-current px-4 py-2 text-sm ${className}`;
  if (!href) return <span aria-disabled="true" className={`${style} opacity-60`} title="Contact option is not configured">{label} (unavailable)</span>;
  return <a href={href} className={style} target={kind === "whatsapp" ? "_blank" : undefined}
    rel={kind === "whatsapp" ? "noopener noreferrer" : undefined}
    onClick={() => trackContact(`${kind}_clicked`, product)}>
    <Icon size={16} aria-hidden />{label}{kind === "whatsapp" && <span className="sr-only"> (opens in a new tab)</span>}
  </a>;
}
export function ContactOptions({ product }: { product?: string }) {
  return <div className="mt-5 flex flex-wrap gap-3" aria-label="Contact options">
    <ContactCTA kind="whatsapp" product={product} />
    <ContactCTA kind="email" product={product} />
    <ContactCTA kind="phone" />
  </div>;
}
