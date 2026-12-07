"use client";

import Image from "next/image";
import type { DiningContent, SiteConfig } from "@/types/content";
import { ArrowRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface DiningSectionProps {
  content: DiningContent;
  decorations: SiteConfig["decorations"];
  onOpenDining: () => void;
}

export function DiningSection({
  content,
  decorations,
  onOpenDining,
}: DiningSectionProps) {
  const words = content.title.trim().split(" ");
  const accent = words.length > 1 ? words.pop() : null;
  const lead = words.join(" ");

  return (
    <section
      id="dining"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6EE] via-[#F7F0E2] to-[#FAF6EE] py-18"
    >
      <div className="pointer-events-none absolute -right-12 top-0 z-0 w-40 select-none opacity-70 sm:w-52">
        <Image
          src={decorations.leafRight}
          alt=""
          width={260}
          height={260}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <div className="group relative">
              <div className="pointer-events-none absolute -bottom-4 -left-4 h-full w-full rounded-[28px] border border-[#C99E48]/50 transition-all duration-700 ease-out group-hover:-bottom-5 group-hover:-left-5 motion-reduce:transition-none sm:-bottom-5 sm:-left-5 sm:group-hover:-bottom-6 sm:group-hover:-left-6" />

              <div className="relative h-[320px] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(24,54,34,0.35)] sm:h-[420px] lg:h-[480px]">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183622]/35 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={onOpenDining}
                  aria-label={content.cta.label}
                  className="absolute bottom-5 right-5 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-all duration-500 hover:scale-105 hover:border-[#E4C687] hover:bg-[#E4C687] hover:text-[#1A160B] sm:bottom-7 sm:right-7"
                >
                  <ArrowRightIcon className="h-5 w-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-[#C99E48]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B4842E]">
                  {content.eyebrow}
                </span>
              </div>
            </Reveal>

            <Reveal delayMs={90}>
              <h2 className="mt-7 font-serif text-[2.2rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#1E241E] sm:text-5xl lg:text-[3.2rem]">
                {lead}
                {accent && (
                  <>
                    {" "}
                    <span className="italic text-[#B4842E]">{accent}</span>
                  </>
                )}
              </h2>
            </Reveal>

            <Reveal delayMs={170}>
              <p className="mt-7 max-w-md text-[15px] leading-[1.9] text-[#62645D]">
                {content.description}
              </p>
            </Reveal>

            <Reveal delayMs={250}>
              <button
                type="button"
                onClick={onOpenDining}
                className="btn-forest group mt-10 inline-flex cursor-pointer items-center gap-4 rounded-full py-2 pl-7 pr-2 text-sm font-medium text-white"
              >
                <span>{content.cta.label}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E4C687] text-[#1A160B] transition-transform duration-500 group-hover:translate-x-1">
                  <ArrowRightIcon className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                </span>
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}