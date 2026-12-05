"use client";

import * as React from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const LINKS = [
  { id: "top", href: "#top", label: "Home" },
  { id: "services", href: "#services", label: "Services" },
  { id: "about", href: "#about", label: "About" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState("top");

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 220) setActive("top");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-section]")
    );
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const nav = document.getElementById("siteNav");
      if (nav && !nav.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <nav
      className={`nav${scrolled ? " is-scrolled" : ""}${
        open ? " is-open" : ""
      }`}
      id="siteNav"
      aria-label="Primary navigation"
    >
      <a className="nav-logo" href="#top" aria-label="Kaivex home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/kaivex-icon-trans.png"
          alt=""
          width={40}
          height={40}
          draggable={false}
        />
        <span className="nav-brand-text">KAIVEX</span>
      </a>

      <button
        type="button"
        className="mobile-nav-toggle"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="navLinks"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X className="icon-close" aria-hidden="true" />
        ) : (
          <Menu className="icon-open" aria-hidden="true" />
        )}
      </button>

      <ul className={`nav-links${open ? " open" : ""}`} id="navLinks">
        {LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              data-nav={link.id}
              className={active === link.id ? "active" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
        Build with us
        <ArrowRight aria-hidden="true" />
      </a>
    </nav>
  );
}
