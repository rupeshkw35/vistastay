"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeroContent } from "@/types/content";
import { ArrowRightIcon, PlayCircleIcon } from "./Icons";

interface HeroSectionProps {
  content: HeroContent;
  onBookNow: () => void;
}

export function HeroSection({ content, onBookNow }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const reveal = (delay: number) => ({
    className: `transition-all duration-[900ms] ease-out motion-reduce:transition-none ${
      mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-[#132B1B] sm:min-h-[660px] lg:min-h-[710px]"
    >
      {/* Background image with a slow settle-in zoom */}
      <div
        className={`absolute inset-0 transition-transform duration-[10000ms] ease-out motion-reduce:transition-none ${
          mounted ? "scale-100" : "scale-[1.08]"
        }`}
      >
        <Image
          src={content.backgroundImage}
          alt={content.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Overlays: legibility, vignette, a trace of gold */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1910]/90 via-[#0B1910]/55 to-[#0B1910]/5" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1910]/55 via-transparent to-[#0B1910]/45" />
      <div
        className="absolute inset-0 bg-[radial-gradient(70%_90%_at_0%_100%,rgba(223,185,104,0.14),transparent_65%)]"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 pt-24 sm:px-8 lg:px-10">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <div {...reveal(100)}>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-[#E6C57D] sm:w-14" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E6C57D] sm:text-xs">
                {content.eyebrow}
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1
            className={`font-serif text-[44px] font-semibold leading-[1.04] tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)] sm:text-[58px] lg:text-[68px] ${reveal(250).className}`}
            style={reveal(250).style}
          >
            <span className="block text-balance break-words">
              {content.titlePrefix}
            </span>
            <span className="block bg-gradient-to-r from-[#F3DDA0] via-[#DFB968] to-[#C99A3E] bg-clip-text pb-1 font-medium italic text-transparent">
              {content.titleHighlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`mt-6 max-w-md text-[15px] leading-[1.75] text-white/80 sm:text-base ${reveal(400).className}`}
            style={reveal(400).style}
          >
            {content.subtitle}
          </p>

          {/* CTAs */}
          <div
            className={`mt-10 flex flex-wrap items-center gap-4 ${reveal(550).className}`}
            style={reveal(550).style}
          >
            <button
              type="button"
              onClick={onBookNow}
              className="btn-gold group inline-flex cursor-pointer items-center gap-3 rounded-full py-3 pl-7 pr-3 text-sm font-semibold text-[#1A160B] shadow-[0_14px_40px_-12px_rgba(223,185,104,0.55)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C57D]"
            >
              <span>{content.primaryCta.label}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1A160B]/15 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
            </button>

            <a
              href={content.secondaryCta.href}
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.06] py-3 pl-7 pr-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#DFB968]/70 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C57D]"
            >
              <span>{content.secondaryCta.label}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DFB968]/40 text-[#DFB968] transition-all duration-300 group-hover:scale-110 group-hover:border-[#DFB968] group-hover:bg-[#DFB968] group-hover:text-[#1A160B]">
                <PlayCircleIcon className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Curved bottom edge into the cream section, with a fine gold line */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 lg:h-16"
          aria-hidden="true"
        >
          <path d="M0,24 C360,82 1080,82 1440,24 L1440,80 L0,80 Z" fill="#FAF6EE" />
          <path
            d="M0,24 C360,82 1080,82 1440,24"
            fill="none"
            stroke="#DFB968"
            strokeOpacity={0.45}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </section>
  );
}