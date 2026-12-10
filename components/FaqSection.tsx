"use client";

import { useState } from "react";
import type { FaqContactContent } from "@/types/content";
import { Reveal } from "./Reveal";

interface FaqSectionProps {
  content: FaqContactContent["faq"];
}

const splitAccent = (title: string) => {
  const words = title.trim().split(" ");
  const accent = words.length > 1 ? words.pop() : null;
  return { lead: words.join(" "), accent };
};

export function FaqSection({ content }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    content.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const faqTitle = splitAccent(content.title);

  return (
    <section
      id="faq"
      className="relative overflow-x-clip bg-[#FAF6EE] py-10 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Header Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-[#C99E48]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B4842E]">
                  {content.eyebrow}
                </span>
              </div>
              <h2 className="mt-6 font-serif text-[2.1rem] font-medium leading-[1.1] tracking-[-0.015em] text-[#1E241E] sm:text-[2.6rem]">
                {faqTitle.lead}
                {faqTitle.accent && (
                  <>
                    {" "}
                    <span className="italic text-[#B4842E]">
                      {faqTitle.accent}
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.8] text-[#62645D]">
                {content.subtitle}
              </p>
            </Reveal>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-7">
            <ul className="border-t border-[#183622]/15">
              {content.items.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <li key={item.id}>
                    <Reveal delayMs={idx * 70}>
                      <div className="group relative border-b border-[#183622]/15">
                        <span
                          className={`absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-[#B4842E] via-[#E4C687] to-transparent transition-transform duration-700 ease-out motion-reduce:transition-none ${
                            isOpen
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          className="flex w-full cursor-pointer items-center gap-4 py-5 text-left"
                        >
                          <span
                            className={`w-6 shrink-0 text-[11px] font-semibold tracking-[0.2em] transition-colors duration-500 ${
                              isOpen ? "text-[#B4842E]" : "text-[#B4842E]/60"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`flex-1 font-serif text-[1.15rem] font-medium leading-snug transition-colors duration-500 ${
                              isOpen ? "text-[#183622]" : "text-[#1E241E]"
                            }`}
                          >
                            {item.question}
                          </span>
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-all duration-500 motion-reduce:transition-none ${
                              isOpen
                                ? "rotate-45 border-[#183622] bg-[#183622] text-[#E4C687]"
                                : "border-[#183622]/20 text-[#183622] group-hover:border-[#C99E48]"
                            }`}
                          >
                            +
                          </span>
                        </button>

                        <div
                          className={`grid transition-all duration-500 ease-out motion-reduce:transition-none ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="max-w-xl pb-6 pl-10 pr-12 text-[14.5px] leading-[1.85] text-[#62645D]">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
