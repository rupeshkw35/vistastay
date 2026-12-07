"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeaderContent, SiteConfig } from "@/types/content";
import { ArrowRightIcon, CloseIcon } from "./Icons";

interface NavbarProps {
  site: SiteConfig;
  header: HeaderContent;
}

export function Navbar({ site, header }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    header.navLinks[0]?.href ?? "#home"
  );

  useEffect(() => {
    const trackedHrefs = [
      ...header.navLinks.map((link) => link.href),
      header.ctaButton.href,
    ].filter((href, idx, arr) => href.startsWith("#") && arr.indexOf(href) === idx);

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 36);

      if (window.scrollY < 80) {
        setActiveHref(header.navLinks[0]?.href ?? "#home");
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom && trackedHrefs.length > 0) {
        setActiveHref(trackedHrefs[trackedHrefs.length - 1]);
        return;
      }

      const triggerOffset = 150;
      let current = header.navLinks[0]?.href ?? "#home";

      for (const href of trackedHrefs) {
        const el = document.getElementById(href.slice(1));
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          current = href;
        }
      }

      setActiveHref(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [header.navLinks, header.ctaButton.href]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#132B1B]/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.2)] py-2.5"
          : "bg-gradient-to-b from-black/55 via-black/25 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => setActiveHref("#home")}
          className="group relative flex items-center shrink-0 focus:outline-none"
          aria-label={site.logo.alt}
        >
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={175}
            height={52}
            priority
            className="h-10 sm:h-11 w-auto object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-white/85">
          {header.navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-2 transition-colors hover:text-[#E2BE73] after:absolute after:bottom-0.5 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[#DFB968] after:transition-transform after:duration-300 after:origin-left ${
                  isActive
                    ? "text-white after:scale-x-100"
                    : "after:scale-x-0"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={header.ctaButton.href}
            onClick={() => setActiveHref(header.ctaButton.href)}
            className={`btn-gold group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#1A160B] ${
              activeHref === header.ctaButton.href
                ? "ring-2 ring-white/75 ring-offset-2 ring-offset-[#132B1B]"
                : ""
            }`}
          >
            <span>{header.ctaButton.label}</span>
            <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <CloseIcon className="w-5 h-5" />
            ) : (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mt-2 rounded-2xl border border-[#C99E48]/25 bg-[#132B1B]/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col gap-1">
            {header.navLinks.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileOpen(false);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/12 text-[#E2BE73]"
                      : "text-white/90 hover:bg-white/10 hover:text-[#E2BE73]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
