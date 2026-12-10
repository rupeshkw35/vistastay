"use client";

import Image from "next/image";
import { useState } from "react";
import type { SiteConfig, TestimonialsContent } from "@/types/content";
import { ChevronLeftIcon, ChevronRightIcon, StarFilledIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface TestimonialsSectionProps {
  content: TestimonialsContent;
  decorations: SiteConfig["decorations"];
}

export function TestimonialsSection({
  content,
  decorations,
}: TestimonialsSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const total = content.items.length;

  const visibleItems = Array.from({ length: Math.min(3, total) }, (_, i) => {
    return content.items[(startIndex + i) % total];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const words = content.title.trim().split(" ");
  const accent = words.length > 1 ? words.pop() : null;
  const lead = words.join(" ");

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-[#183622] via-[#142E1D] to-[#183622] py-10 sm:py-18"
    >
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="h-9 w-full fill-[#FAF6EE] sm:h-12"
        >
          <path d="M0,0 L1440,0 L1440,22 C1080,72 360,72 0,22 Z" />
        </svg>
      </div>

      <div className="pointer-events-none absolute -left-10 bottom-4 z-0 w-36 select-none opacity-30 sm:w-48">
        <Image
          src={decorations.leafLeft}
          alt=""
          width={240}
          height={360}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>
      <div className="pointer-events-none absolute -right-10 top-12 z-0 w-36 select-none opacity-30 sm:w-48">
        <Image
          src={decorations.leafRight}
          alt=""
          width={240}
          height={240}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 pt-4 sm:pt-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-[#DFB968]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#DFB968]">
                  {content.eyebrow}
                </span>
              </div>
            </Reveal>

            <Reveal delayMs={90}>
              <h2 className="mt-7 font-serif text-[2.2rem] font-medium leading-[1.08] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.4rem]">
                {lead}
                {accent && (
                  <>
                    {" "}
                    <span className="italic text-[#DFB968]">{accent}</span>
                  </>
                )}
              </h2>
            </Reveal>
          </div>

          <Reveal delayMs={160}>
            <div className="flex items-center gap-5">
              <span className="text-[11px] font-semibold tabular-nums tracking-[0.25em] text-white/50">
                <span className="text-[#DFB968]">
                  {String(startIndex + 1).padStart(2, "0")}
                </span>
                <span className="mx-2">/</span>
                {String(total).padStart(2, "0")}
              </span>
              <span className="h-px w-10 bg-white/20" />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonials"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-all duration-500 hover:border-[#DFB968] hover:bg-[#DFB968] hover:text-[#1A160B] motion-reduce:transition-none"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonials"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-all duration-500 hover:border-[#DFB968] hover:bg-[#DFB968] hover:text-[#1A160B] motion-reduce:transition-none"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* White Review Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-14 md:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <Reveal
              key={`${item.id}-${startIndex}`}
              delayMs={idx * 80}
              className="h-full"
            >
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#EAE0CC] bg-white p-7 shadow-[0_20px_45px_-18px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#DFB968] hover:shadow-[0_26px_55px_-16px_rgba(0,0,0,0.45)] motion-reduce:transition-none">
                <span className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#DFB968] via-[#B4842E] to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />

                <div>
                  {/* Review Header: Profile Pic + Name + Role */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#DFB968]/45 transition-transform duration-500 group-hover:scale-105">
                        <Image
                          src={item.avatar}
                          alt={item.author}
                          width={48}
                          height={48}
                          unoptimized
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-serif text-[17px] font-semibold leading-tight text-[#1E241E]">
                          {item.author}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#6B7066]">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF4E8] px-2.5 py-1 text-xs font-semibold text-[#B4842E]">
                      <StarFilledIcon className="h-3 w-3 text-[#DFB968]" />
                      <span>{item.rating.toFixed(1)}</span>
                    </span>
                  </div>

                  {/* Star Rating Row */}
                  <div className="mt-5 flex items-center gap-1 text-[#D8A53A]">
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <StarFilledIcon key={sIdx} className="h-4 w-4" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="mt-3.5 text-[15px] leading-[1.75] text-[#3B3E37]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Review Footer */}
                <div className="mt-6 flex items-center justify-between border-t border-[#EFE8DA] pt-4 text-xs text-[#7B7E75]">
                  <span>{item.date}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#183622]">
                    <svg
                      className="h-3.5 w-3.5 text-[#2E7D4B]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {item.role}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
