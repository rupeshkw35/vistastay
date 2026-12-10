"use client";

import Image from "next/image";
import type { AboutContent, SiteConfig } from "@/types/content";
import { ArrowRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface AboutSectionProps {
  content: AboutContent;
  decorations: SiteConfig["decorations"];
}

export function AboutSection({ content, decorations }: AboutSectionProps) {
  return (
    <section id="about" className="relative overflow-hidden bg-[#FAF6EE] py-10 sm:py-20 lg:py-24">
      {/* Subtle decorative palm leaf on left edge */}
      <div className="pointer-events-none absolute -left-8 top-2 z-0 hidden w-36 select-none opacity-90 sm:w-48 lg:block lg:w-56">
        <Image
          src={decorations.leafLeft}
          alt=""
          width={260}
          height={420}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <Reveal className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B4842E] uppercase">
                {content.eyebrow}
              </span>
              <span className="h-[1px] w-14 bg-[#C99E48]/65" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] text-[#1E241E]">
              {content.title}
            </h2>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#62645D]">
              {content.description}
            </p>

            <div className="mt-7">
              <a
                href={content.cta.href}
                className="btn-forest group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                <span>{content.cta.label}</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>

          {/* Right 3-Image Bento Collage */}
          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              {/* Large Tall Left Image */}
              <div className="group relative col-span-7 h-[270px] sm:h-[340px] lg:h-[360px] overflow-hidden rounded-2xl shadow-[0_14px_34px_-10px_rgba(24,54,34,0.22)]">
                <Image
                  src={content.images.main.src}
                  alt={content.images.main.alt}
                  fill
                  sizes="(max-width: 1024px) 60vw, 35vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Right Stacked Pair */}
              <div className="col-span-5 flex flex-col gap-4 sm:gap-5">
                <div className="group relative h-[127px] sm:h-[160px] lg:h-[170px] overflow-hidden rounded-2xl shadow-[0_12px_28px_-10px_rgba(24,54,34,0.2)]">
                  <Image
                    src={content.images.topRight.src}
                    alt={content.images.topRight.alt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="group relative h-[127px] sm:h-[160px] lg:h-[170px] overflow-hidden rounded-2xl shadow-[0_12px_28px_-10px_rgba(24,54,34,0.2)]">
                  <Image
                    src={content.images.bottomRight.src}
                    alt={content.images.bottomRight.alt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
