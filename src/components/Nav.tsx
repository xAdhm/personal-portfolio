"use client";

import { useEffect, useRef, useState } from "react";
import { hero, nav, social } from "@/content/site";
import { Wedge } from "./ui";

const sectionIds = nav.map((item) => item.href.slice(1));

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Solid background once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    const onTop = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    };
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  // Close the menu on Escape or a click outside it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled || open ? "border-b border-line bg-black/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <a
          href="#top"
          onClick={close}
          className="font-[family-name:var(--font-cut)] text-[1.2rem] font-bold tracking-[0.02em] uppercase"
        >
          {hero.firstName}
          <sup className="ml-0.5 text-[0.55em]">®</sup>
        </a>

        <ul className="type-cut hidden items-center gap-10 text-[0.85rem] md:flex">
          {nav.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`wedge-link ${isActive ? "is-active" : ""}`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-10 w-10 cursor-pointer flex-col items-end justify-center gap-1.5"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <Wedge
            className={`h-[3px] w-8 text-white transition-transform duration-300 ${open ? "translate-y-[4.5px] rotate-[20deg]" : ""}`}
          />
          <Wedge
            className={`h-[3px] text-white transition-all duration-300 ${open ? "w-8 -translate-y-[4.5px] -rotate-[20deg]" : "w-5"}`}
          />
        </button>
      </div>

      <div
        id="site-menu"
        ref={menuRef}
        hidden={!open}
        className="shell pb-8"
      >
        <div className="grid gap-8 border-t border-line pt-6 sm:grid-cols-[1fr_auto]">
          <ul className="type-cut space-y-1 text-[clamp(1.6rem,5vw,2.4rem)] font-bold">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  aria-current={active === item.href.slice(1) ? "location" : undefined}
                  className="group inline-flex items-center gap-4 py-1 aria-[current=location]:text-white text-white/75 hover:text-white"
                >
                  {item.label}
                  <Wedge className="h-[4px] w-0 text-maroon-hi transition-all duration-300 group-hover:w-10 group-aria-[current=location]:w-10" />
                </a>
              </li>
            ))}
          </ul>
          <ul className="type-cut flex gap-6 self-end text-[0.85rem] sm:flex-col sm:gap-2 sm:text-right">
            {social.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="wedge-link" onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
