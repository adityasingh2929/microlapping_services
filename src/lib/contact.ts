import { CONTACTS } from "./data";

export interface CompanyContact { phone: string; email: string; whatsapp: string }
export function phoneDigits(value: string) {
  if (!/^[+\d\s().-]+$/.test(value)) return "";
  const digits = value.replace(/\D/g, "");
  return /^[1-9]\d{6,14}$/.test(digits) ? digits : "";
}
export function emailAddress(value: string) {
  return /^[^\s@<>?,;:]+@[^\s@<>?,;:]+\.[^\s@<>?,;:]+$/.test(value) ? value : "";
}
export const defaultContact: CompanyContact = {
  phone: CONTACTS.people[0].phoneHref,
  email: CONTACTS.emails[1],
  whatsapp: "",
};
export function contactHref(kind: "whatsapp" | "email" | "phone", contact: CompanyContact, product?: string) {
  if (kind === "phone") return phoneDigits(contact.phone) ? `tel:+${phoneDigits(contact.phone)}` : "";
  if (kind === "whatsapp") {
    const number = phoneDigits(contact.whatsapp);
    const message = product
      ? `Hello, I am interested in the ${product} from Amardeep Microlapping. Please share the specifications, pricing and quotation details.`
      : "Hello, I am interested in Amardeep Microlapping's products. I would like to know more about your machines and request a quotation.";
    return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "";
  }
  const email = emailAddress(contact.email);
  const subject = product ? `Enquiry - ${product}` : "Product Enquiry - Amardeep Microlapping";
  const body = `Hello Amardeep Microlapping,\n\nI am interested in ${product ? `your ${product}` : "your products"}.\n\nPlease share the product specifications, pricing, availability and delivery details.\n\nCompany:\nQuantity:\nPhone:\n\nThank you.`;
  return email ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : "";
}
