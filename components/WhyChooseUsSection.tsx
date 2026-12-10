"use client";

import Image from "next/image";
import type { WhyChooseUsContent } from "@/types/content";
import { FeatureIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface WhyChooseUsSectionProps {
  content: WhyChooseUsContent;
}

export function WhyChooseUsSection({ content }: WhyChooseUsSectionProps) {
  const words = content.title.trim().split(" ");
  const accent = words.length > 1 ? words.pop() : null;
  const lead = words.join(" ");

  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6EE] via-[#F4ECDC] to-[#FAF6EE] py-10 sm:py-18"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-[#C99E48]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B4842E]">
                {content.eyebrow}
              </span>
              <span className="h-px w-12 bg-[#C99E48]" />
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
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-16 sm:gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          <div className="lg:col-span-7">
            <div className="grid h-full grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#183622]/15 bg-[#183622]/15 sm:grid-cols-2">
              {content.items.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 80} className="h-full">
                  <div className="group relative flex h-full flex-col overflow-hidden bg-[#FBF7EE] p-8 transition-colors duration-500 hover:bg-[#183622] motion-reduce:transition-none sm:p-9">
                    <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-[#C99E48] via-[#E4C687] to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />

                    <div className="flex items-start justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#183622]/15 text-[#B4842E] transition-all duration-500 group-hover:border-[#E4C687] group-hover:bg-[#E4C687] group-hover:text-[#183622] motion-reduce:transition-none">
                        <FeatureIcon
                          type={item.icon}
                          className="h-6 w-6 transition-transform duration-500 group-hover:scale-110"
                        />
                      </span>
                      <span className="text-[11px] font-semibold tracking-[0.2em] text-[#B4842E]/70 transition-colors duration-500 group-hover:text-[#E4C687]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-9 font-serif text-[1.35rem] font-medium leading-snug text-[#1E241E] transition-colors duration-500 group-hover:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#62645D] transition-colors duration-500 group-hover:text-white/70">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delayMs={150} className="lg:col-span-5">
            <div className="group relative h-full">
              <div className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-[2.5rem] rounded-tr-2xl rounded-bl-[3.5rem] border border-[#C99E48]/50 transition-all duration-700 ease-out group-hover:-bottom-5 group-hover:-right-5 motion-reduce:transition-none sm:-bottom-5 sm:-right-5 sm:group-hover:-bottom-6 sm:group-hover:-right-6" />

              <div className="relative h-[360px] overflow-hidden rounded-[2.5rem] rounded-tr-2xl rounded-bl-[3.5rem] shadow-[0_30px_60px_-30px_rgba(24,54,34,0.35)] sm:h-[440px] lg:h-full lg:min-h-[460px]">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183622]/30 via-transparent to-transparent" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}