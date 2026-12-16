"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { families } from "@/lib/catalogue";
import { services } from "@/lib/services";
import "./nav-menus.css";

export default function NavMenus({ mobile = false, close }: { mobile?: boolean; close?: () => void }) {
  const [open, setOpen] = useState("");
  const pinned = useRef("");
  const leaveTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);
  const active = useRef<HTMLButtonElement | null>(null);
  function dismiss() {
    window.clearTimeout(leaveTimer.current);
    setOpen("");
    pinned.current = "";
  }
  useEffect(() => {
    if (!open || mobile) return;
    function outside(event: Event) {
      if (!(event.target as Element).closest(".nav-branch")) dismiss();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        dismiss();
        active.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open, mobile]);

  const Item = mobile ? "div" : "li";
  return <>{["Products", "Services"].map(label => {
    const products = label === "Products";
    const expanded = open === label;
    const panelId = (mobile ? "compact-" : "primary-") + label;
    return <Item key={label} className="nav-branch"
      onPointerEnter={event => {
        if (!mobile && event.pointerType === "mouse") {
          window.clearTimeout(leaveTimer.current);
          active.current = event.currentTarget.querySelector("button");
          pinned.current = "";
          setOpen(label);
        }
      }}
      onPointerLeave={event => {
        if (!mobile && event.pointerType === "mouse") leaveTimer.current = window.setTimeout(dismiss, 180);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) dismiss();
      }}>
      <button type="button" aria-expanded={expanded} aria-controls={panelId}
        className={mobile ? "quick-nav-item" : "nav-link"}
        onClick={event => {
          active.current = event.currentTarget;
          if (pinned.current === label) dismiss();
          else { pinned.current = label; setOpen(label); }
        }}>
        {label}<ChevronDown size={15} aria-hidden />
      </button>
      <div id={panelId} hidden={!expanded} className="nav-panel" data-lenis-prevent
        onClick={event => { if ((event.target as Element).closest("a")) { dismiss(); close?.(); } }}>
        <a className="nav-overview" href={products ? "#catalogue" : "#services"}>
          {products ? "Full product catalogue" : "All services"}<ArrowUpRight size={17} aria-hidden />
        </a>
        {products ? <>
          <div className="nav-families">
            {families.map((name, i) => <a key={name} href="#catalogue"
              onClick={() => window.dispatchEvent(new CustomEvent("amardeep:family", { detail: i }))}>{name}</a>)}
          </div>
          <div className="nav-shortcuts"><a href="#machines">Featured machines</a><a href="#accessories">Accessories</a><a href="#resources">Machine specifications</a></div>
        </> : services.map(service => <a key={service.id} href={"#" + service.id}>
          {service.name}<small>{service.summary}</small>
        </a>)}
      </div>
    </Item>;
  })}</>;
}
