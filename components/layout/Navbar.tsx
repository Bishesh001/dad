"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { NAV, SITE } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${scrolled || open ? "border-line bg-ivory" : "border-transparent"}`}>
      <div aria-hidden className="h-[3px] bg-linear-to-r from-terracotta via-wheat to-sage" />
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/#home" aria-label={`${SITE.name}, home`}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] font-semibold text-forest lg:flex">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="link">{n.label}</Link>)}
          <Link href="/#contact" className="btn ml-2 min-h-11! py-2!">Get Wholesale Quote</Link>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-2 grid size-12 place-items-center text-forest lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-out lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="wrap flex max-h-[calc(100svh-4.5rem)] flex-col overflow-y-auto pb-7">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line py-3.5 font-serif text-2xl text-forest">{n.label}</Link>
            ))}
            <Link href="/#contact" onClick={() => setOpen(false)} className="btn mt-6">Get Wholesale Quote</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
