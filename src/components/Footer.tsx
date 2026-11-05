"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { ContactOptions } from "./ContactCTA";
import { trackContact } from "@/lib/analytics";
import { CONTACTS, SOCIAL_LINKS } from "@/lib/data";

/**
 * 11 — FOOTER.
 *
 * The practical ending: who to call, where to write, where to visit, where to
 * go on the page. No marketing block, no map (section 08 owns that), no
 * newsletter.
 *
 * Every contact string comes from CONTACTS — people, emails and address are
 * never retyped here, so the footer cannot drift from the rest of the site.
 * Socials come from SOCIAL_LINKS and are rendered as text labels: lucide-react
 * has no X mark, and mixing one text label into a row of icons reads worse than
 * four consistent labels. No second icon library was added.
 *
 * The old Privacy Policy / Terms of Sale links were href="#" — dead controls
 * that looked real. There is no approved legal copy to link to, so they are
 * removed rather than faked.
 * TODO: restore both as real links once legal pages exist.
 */

/** Page anchors, each of which resolves to a section that exists. */
const NAV = [
  { label: "Machines", href: "#machines" },
  { label: "Process", href: "#process" },
  { label: "Applications", href: "#applications" },
  { label: "Company", href: "#company" },
  { label: "Exhibitions", href: "#exhibitions" },
  { label: "Resources", href: "#resources" },
  { label: "Get a Quote", href: "#quote" },
];

const headClass = "mono-label text-[11px] font-normal tracking-[0.2em] text-amber";
const linkClass =
  "text-[13.5px] text-footer-link underline-offset-4 transition-colors hover:text-amber hover:underline";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    CONTACTS.address.oneLine
  )}`;

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".footer-reveal",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 82%" },
          }
        );
        gsap.fromTo(
          ".footer-sweep",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 78%",
              end: "top 28%",
              scrub: 0.6,
            },
          }
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <footer ref={root} id="contact" aria-label="Site footer" className="bg-footer-bg">
      <div className="mx-auto max-w-[1440px] px-5 pb-7 pt-16 md:px-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[minmax(0,300px)_repeat(3,minmax(0,1fr))] lg:gap-10">
          {/* Who */}
          <div className="footer-reveal">
            <p className="text-[17px] font-semibold tracking-[0.25em] text-ink">
              AMARDEEP
            </p>
            <p className="mt-3.5 max-w-[300px] text-[13.5px] leading-relaxed text-dim">
              Lapping and polishing machines, made in Ahmedabad, India.
            </p>
          </div>

          {/* Talk to us */}
          <div className="footer-reveal">
            <h2 className={headClass}>CONTACT</h2>
            <a href="#quote" className="mt-4 inline-flex min-h-11 items-center text-amber underline">Request a Quote</a>
            <ContactOptions />
            <ul className="mt-3 space-y-3.5">
              {CONTACTS.people.map((person) => (
                <li key={person.phoneHref}>
                  <span className="block text-[13.5px] text-dim">
                    {person.name}
                  </span>
                  <a onClick={() => trackContact("phone_clicked")} href={`tel:${person.phoneHref}`} className={linkClass}>
                    {person.phone}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-4 space-y-2.5">
              {CONTACTS.emails.map((email) => (
                <li key={email}>
                  <a onClick={() => trackContact("email_clicked")} href={`mailto:${email}`} className={linkClass}>
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Where we are */}
          <div className="footer-reveal">
            <h2 className={headClass}>VISIT</h2>
            <address className="mt-3 text-[13.5px] not-italic leading-relaxed text-dim">
              {CONTACTS.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block">
                {CONTACTS.address.city}, {CONTACTS.address.state}-
                {CONTACTS.address.postalCode}
              </span>
              <span className="block">{CONTACTS.address.country}</span>
            </address>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} mt-3 inline-flex items-center gap-1`}
            >
              Get directions
              <ArrowUpRight size={11} aria-hidden />
            </a>
          </div>

          {/* Where to go */}
          <div className="footer-reveal">
            <nav aria-label="Footer">
              <h2 className={headClass}>GO TO</h2>
              <ul className="mt-3 space-y-2.5">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <h2 className={`${headClass} mt-8`}>FOLLOW</h2>
            <ul className="mt-3 space-y-2.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} inline-flex items-center gap-1`}
                  >
                    {social.label}
                    <span className="sr-only">(opens in a new tab)</span>
                    <ArrowUpRight size={11} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="footer-reveal relative mt-11 h-px w-full bg-line"
          aria-hidden
        >
          <span className="footer-sweep absolute inset-0" />
        </div>

        <div className="footer-reveal mt-6">
          <p className="text-[12px] text-dim">
            © 2026 Amardeep Enterprise. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
