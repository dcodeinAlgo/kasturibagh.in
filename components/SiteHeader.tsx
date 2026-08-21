"use client";

import { nav, site, whatsappUrl } from "@/lib/site";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const overHero =
    pathname === "/" ||
    pathname === "/stay" ||
    pathname === "/experience" ||
    pathname === "/dining" ||
    pathname === "/events" ||
    pathname === "/gallery";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-nav-open", open);
    return () => document.documentElement.removeAttribute("data-nav-open");
  }, [open]);

  const solid = scrolled || !overHero || open;
  const light = overHero && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        solid
          ? "bg-ivory/96 shadow-[0_1px_0_0_rgba(28,25,21,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`relative z-50 mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 transition-[padding] duration-500 sm:px-6 md:px-10 ${
          scrolled ? "py-2.5" : "py-3.5 md:py-6"
        }`}
      >
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label={`${site.name} home`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border sm:h-10 sm:w-10 ${
              light ? "border-white/30 bg-ink/50" : "border-gold/30 bg-ink"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/website-images/logo.webp" alt="" className="h-7 w-7 object-contain sm:h-8 sm:w-8" />
          </span>
          <span className="min-w-0 leading-none">
            <span
              className={`block truncate font-display text-[1.05rem] font-medium tracking-[0.02em] sm:text-[1.35rem] ${
                light ? "text-ivory" : "text-ink"
              }`}
            >
              Kasturi Bagh
            </span>
            <span
              className={`mt-0.5 block text-[0.58rem] font-light uppercase tracking-[0.22em] sm:tracking-[0.28em] ${
                light ? "text-ivory/70" : "text-muted"
              }`}
            >
              Jaipur
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                  light ? "text-ivory/85 hover:text-ivory" : "text-charcoal/80 hover:text-ink"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/enquire"
            className={`hidden min-h-10 items-center px-3 text-[0.62rem] font-medium uppercase tracking-[0.14em] sm:inline-flex sm:px-4 lg:px-5 lg:py-2.5 lg:text-[0.72rem] lg:tracking-[0.2em] ${
              light
                ? "border border-ivory/50 text-ivory"
                : "border border-ink bg-ink text-ivory"
            }`}
          >
            Enquire
          </Link>
          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${
              light ? "bg-ink/55 text-ivory ring-1 ring-ivory/30" : "bg-ink text-ivory"
            }`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-5 bg-current transition ${open ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>
      {mounted
        ? createPortal(
            <div
              id="mobile-nav"
              className={`fixed inset-0 z-40 bg-ivory px-6 pt-[calc(5.75rem+env(safe-area-inset-top))] transition-opacity duration-500 lg:hidden ${
                open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <nav
                className="flex h-full flex-col overflow-y-auto pb-[max(2rem,env(safe-area-inset-bottom))]"
                aria-label="Mobile"
              >
                <div className="flex flex-col">
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex min-h-14 items-center border-b border-ink/10 font-display text-[2rem] text-ink sm:text-4xl"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    href="/enquire"
                    className="inline-flex min-h-12 items-center justify-center bg-ink text-[0.72rem] uppercase tracking-[0.2em] text-ivory"
                  >
                    Enquire Now
                  </Link>
                  <a
                    href={whatsappUrl()}
                    className="inline-flex min-h-12 items-center justify-center border border-ink text-[0.72rem] uppercase tracking-[0.2em] text-ink"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                  <a
                    href={`tel:${site.phone.tel}`}
                    className="inline-flex min-h-12 items-center justify-center text-[0.72rem] uppercase tracking-[0.2em] text-muted"
                  >
                    Call {site.phone.display}
                  </a>
                </div>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}
