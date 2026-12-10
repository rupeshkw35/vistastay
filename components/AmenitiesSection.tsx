"use client";

import type { MouseEvent } from "react";
import type { AmenitiesContent } from "@/types/content";
import { AmenityIcon, ArrowRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface AmenitiesSectionProps {
  content: AmenitiesContent;
}

export function AmenitiesSection({ content }: AmenitiesSectionProps) {
  const goToContact = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("contact");
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const words = content.title.trim().split(" ");
  const accent = words.length > 1 ? words.pop() : null;
  const lead = words.join(" ");

  return (
    <section
      id="amenities"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FAF6EE] via-[#F3EBDC] to-[#FAF6EE] py-10 sm:py-18"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="h-px w-12 bg-[#C99E48]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B4842E]">
                    {content.eyebrow}
                  </span>
                </div>
              </Reveal>

              <Reveal delayMs={90}>
                <h2 className="mt-7 font-serif text-[2.2rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#1E241E] sm:text-5xl lg:text-[3.4rem]">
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
                <a
                  href={content.cta.href}
                  className="group mt-10 inline-flex items-center gap-4 text-sm font-semibold text-[#183622]"
                >
                  <span className="relative pb-1">
                    {content.cta.label}
                    <span className="absolute bottom-0 left-0 h-px w-full bg-[#183622]/25" />
                    <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#B4842E] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#183622]/20 transition-all duration-500 group-hover:border-[#183622] group-hover:bg-[#183622] group-hover:text-[#E4C687]">
                    <ArrowRightIcon className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                  </span>
                </a>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="border-t border-[#183622]/15 [&:has(a:hover)>li:not(:hover)]:opacity-45">
              {content.items.map((item, idx) => (
                <li
                  key={item.id}
                  className="transition-opacity duration-500 motion-reduce:transition-none"
                >
                  <Reveal delayMs={idx * 80}>
                    <a
                      href="#contact"
                      onClick={goToContact}
                      aria-label={`${item.name} – enquire`}
                      className="group relative flex items-center gap-5 border-b border-[#183622]/15 py-7 sm:gap-8 sm:py-8"
                    >
                      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-[#B4842E] via-[#E4C687] to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />

                      <span className="hidden w-8 shrink-0 text-[11px] font-semibold tracking-[0.2em] text-[#B4842E]/70 transition-colors duration-500 group-hover:text-[#B4842E] sm:block">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#183622]/15 text-[#183622] transition-all duration-500 group-hover:border-[#183622] group-hover:bg-[#183622] group-hover:text-[#E4C687] motion-reduce:transition-none sm:h-16 sm:w-16">
                        <AmenityIcon
                          type={item.icon}
                          className="h-6 w-6 transition-transform duration-500 group-hover:scale-110 sm:h-7 sm:w-7"
                        />
                      </span>

                      <div className="min-w-0 flex-1 transition-transform duration-500 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none">
                        <h3 className="font-serif text-xl font-medium leading-snug text-[#1E241E] sm:text-[1.5rem]">
                          {item.name}
                        </h3>
                        <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed text-[#62645D]">
                          {item.description}
                        </p>
                      </div>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#183622]/50 transition-all duration-500 group-hover:bg-[#C99E48] group-hover:text-[#1A160B]">
                        <ArrowRightIcon className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                      </span>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}