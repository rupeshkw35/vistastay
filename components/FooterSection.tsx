"use client";

import Image from "next/image";
import type { FooterContent, SiteConfig } from "@/types/content";
import { ArrowRightIcon, SocialIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface FooterSectionProps {
  site: SiteConfig;
  content: FooterContent;
}

export function FooterSection({ site, content }: FooterSectionProps) {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-gradient-to-b from-[#132B1B] to-[#0E2016] pt-12 pb-6 text-white/85 sm:pt-18 sm:pb-8"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#DFB968]/60 to-transparent" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#DFB968]/10 blur-3xl" />

      <div className="pointer-events-none absolute -left-8 bottom-0 z-0 w-32 select-none opacity-25 sm:w-44">
        <Image
          src={site.decorations.leafLeft}
          alt=""
          width={220}
          height={340}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>
      <div className="pointer-events-none absolute -right-8 bottom-0 z-0 w-32 select-none opacity-25 sm:w-44">
        <Image
          src={site.decorations.leafRight}
          alt=""
          width={220}
          height={220}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <a href="#home" className="group inline-block">
              <Image
                src={site.logo.src}
                alt={site.logo.alt}
                width={210}
                height={64}
                className="h-14 w-auto object-contain mix-blend-screen transition-opacity duration-500 group-hover:opacity-80"
              />
            </a>

            <p className="mt-6 max-w-sm text-[15px] leading-[1.9] text-white/65">
              {content.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              {content.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-500 hover:-translate-y-1 hover:border-[#DFB968] hover:bg-[#DFB968] hover:text-[#132B1B]"
                >
                  <SocialIcon type={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:col-span-7 lg:gap-14">
            <Reveal delayMs={90}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#DFB968]">
                {content.quickLinksTitle}
              </h3>
              <ul className="mt-6 border-t border-white/10">
                {content.quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group flex items-center justify-between border-b border-white/10 py-3.5 text-[15px] text-white/70 transition-colors duration-500 hover:text-white"
                    >
                      <span className="transition-transform duration-500 group-hover:translate-x-1.5">
                        {link.label}
                      </span>
                      <ArrowRightIcon className="h-4 w-4 -translate-x-2 -rotate-45 text-[#DFB968] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delayMs={180}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#DFB968]">
                {content.servicesTitle}
              </h3>
              <ul className="mt-6 border-t border-white/10">
                {content.services.map((service) => (
                  <li key={service.label}>
                    <a
                      href={service.href}
                      className="group flex items-center justify-between border-b border-white/10 py-3.5 text-[15px] text-white/70 transition-colors duration-500 hover:text-white"
                    >
                      <span className="transition-transform duration-500 group-hover:translate-x-1.5">
                        {service.label}
                      </span>
                      <ArrowRightIcon className="h-4 w-4 -translate-x-2 -rotate-45 text-[#DFB968] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:mt-16 sm:flex-row sm:pt-8">
          <p className="tracking-wide">{content.copyright}</p>

          <p className="tracking-wide">
            {content.poweredBy.label}{" "}
            <a
              href={content.poweredBy.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#DFB968] underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
            >
              {content.poweredBy.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}