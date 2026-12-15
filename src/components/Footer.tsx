"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactCTA } from "./ContactCTA";
import { COMPANY_FACTS, CONTACTS, SOCIAL_LINKS } from "@/lib/data";
import { trackContact } from "@/lib/analytics";
import "./footer.css";

const links = ["Catalogue", "Services", "Applications", "Company", "Resources", "Quote"];

export default function Footer() {
  const directions = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(CONTACTS.address.oneLine);
  function requestUpdates(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    const message = "Please send Amardeep Enterprise product and exhibition updates to " + email + ". I agree to receive these emails.";
    window.location.href = "mailto:" + CONTACTS.emails[1] + "?subject=Product%20updates&body=" + encodeURIComponent(message);
  }

  return <footer id="contact" className="site-footer" aria-label="Site footer">
    <div className="footer-inner">
      <address>{CONTACTS.address.oneLine} <a href={directions} target="_blank" rel="noopener noreferrer">Get directions ↗</a></address>
      <div className="footer-columns">
        <div>
          <div className="footer-kicker">EST. {COMPANY_FACTS.established} &nbsp; / &nbsp; AHMEDABAD, INDIA</div>
          <h2>{COMPANY_FACTS.name}</h2>
          <p>Precision lapping and polishing machines</p>
          <div className="footer-people">
            {CONTACTS.people.map(person => <div key={person.phoneHref}>{person.name}
              <a href={"tel:" + person.phoneHref} onClick={() => trackContact("phone_clicked")}>{person.phone}</a>
            </div>)}
          </div>
          {CONTACTS.emails.map(email => <a className="footer-email" key={email} href={"mailto:" + email} onClick={() => trackContact("email_clicked")}>{email}</a>)}
          <div className="footer-ctas"><Link href="/#quote">Request a quote <ArrowUpRight size={16} aria-hidden /></Link><ContactCTA kind="whatsapp" /></div>
        </div>
        <form onSubmit={requestUpdates}>
          <h2>Product &amp; exhibition updates</h2>
          <label htmlFor="updates-email">Email address</label>
          <input id="updates-email" type="email" required autoComplete="email" name="email" placeholder="you@company.com" maxLength={254}/>
          <label className="footer-consent"><input type="checkbox" required />I agree to receive occasional email updates from Amardeep Enterprise.</label>
          <button type="submit">Open email draft <ArrowUpRight size={16} aria-hidden /></button>
          <p>Send the draft to request updates. You can opt out by email at any time.</p>
        </form>
      </div>
      <nav aria-label="Footer">{links.map(link => <Link key={link} href={"/#" + link.toLowerCase()}>{link}</Link>)}</nav>
      <div className="footer-base">
        <small>© {new Date().getFullYear()} Amardeep Enterprise. All rights reserved.</small>
        <div>{SOCIAL_LINKS.map(s => <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>)}</div>
      </div>
    </div>
  </footer>;
}
