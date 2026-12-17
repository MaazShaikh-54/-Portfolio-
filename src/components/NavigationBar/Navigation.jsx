"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { navItems, links } from "@/data/site";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false); // mobile menu
  const navRef = useRef(null);

  // Solid background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10); // no re-render if unchanged
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in the middle of the screen (browser does the work, no scroll maths)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // Mobile menu: close on Escape or a click outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => !navRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <div className="sticky top-0 z-50 px-3 pt-3 md:px-6">
      <nav
        ref={navRef}
        aria-label="Main"
        className={`relative mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border py-2 pr-2 pl-4 transition-[background-color,border-color,box-shadow] duration-300 ${
          solid
            ? "border-white/10 bg-surface shadow-xl shadow-black/30 supports-backdrop-filter:bg-surface/65 supports-backdrop-filter:backdrop-blur-md supports-backdrop-filter:backdrop-saturate-150"
            : "border-transparent bg-transparent"
        }`}
      >
        {/* Logo */}
        <a href="#" className="font-hand text-2xl font-bold text-white transition-colors hover:text-brand" aria-label="Back to top">
          <span className="text-brand">&lt;</span>Maaz<span className="text-brand"> /&gt;</span>
        </a>

        {/* Links (tablet / desktop) */}
        <ul className="hidden items-center gap-1 rounded-xl bg-white/5 p-1 md:flex">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`block rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand ${
                  active === id ? "bg-brand text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={links.resume}
            download
            className="hidden items-center gap-1.5 rounded-lg border border-brand/60 px-3 py-1.5 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-ink sm:inline-flex"
          >
            <Download className="size-4" aria-hidden="true" /> Resume
          </a>

          {/* Hamburger (phones) */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile menu panel */}
        {open && (
          <ul
            id="mobile-menu"
            className="absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-surface p-2 shadow-xl shadow-black/40 md:hidden"
          >
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 font-medium ${active === id ? "bg-brand text-ink" : "text-white/85 hover:bg-white/10"}`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="sm:hidden">
              <a href={links.resume} download className="flex items-center gap-2 rounded-xl px-4 py-3 font-semibold text-brand hover:bg-white/10">
                <Download className="size-4" aria-hidden="true" /> Download resume
              </a>
            </li>
          </ul>
        )}
      </nav>
    </div>
  );
}
