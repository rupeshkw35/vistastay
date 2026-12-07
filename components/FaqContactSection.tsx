"use client";

import Image from "next/image";
import { useState } from "react";
import type { FaqContactContent } from "@/types/content";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface FaqContactSectionProps {
  content: FaqContactContent;
  onOpenContactModal: () => void;
}

const splitAccent = (title: string) => {
  const words = title.trim().split(" ");
  const accent = words.length > 1 ? words.pop() : null;
  return { lead: words.join(" "), accent };
};

export function FaqContactSection({
  content,
  onOpenContactModal,
}: FaqContactSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    content.faq.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const faqTitle = splitAccent(content.faq.title);
  const contactTitle = splitAccent(content.contact.title);

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6EE] via-[#F7F0E2] to-[#FAF6EE] py-18"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-[#C99E48]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B4842E]">
                  {content.faq.eyebrow}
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
                {content.faq.subtitle}
              </p>
            </Reveal>

            <ul className="mt-10 border-t border-[#183622]/15">
              {content.faq.items.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <li key={item.id}>
                    <Reveal delayMs={idx * 70}>
                      <div className="group relative border-b border-[#183622]/15">
                        <span
                          className={`absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-[#B4842E] via-[#E4C687] to-transparent transition-transform duration-700 ease-out motion-reduce:transition-none ${
                            isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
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
                            className={`flex-1 font-serif text-[1.1rem] font-medium leading-snug transition-colors duration-500 ${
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
                            <p className="max-w-md pb-6 pl-10 pr-12 text-[14px] leading-[1.85] text-[#62645D]">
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

          <div className="lg:col-span-4">
            <Reveal delayMs={100}>
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-[#C99E48]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B4842E]">
                  {content.contact.eyebrow}
                </span>
              </div>
              <h2 className="mt-6 font-serif text-[2.1rem] font-medium leading-[1.1] tracking-[-0.015em] text-[#1E241E] sm:text-[2.6rem]">
                {contactTitle.lead}
                {contactTitle.accent && (
                  <>
                    {" "}
                    <span className="italic text-[#B4842E]">
                      {contactTitle.accent}
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.8] text-[#62645D]">
                {content.contact.subtitle}
              </p>
            </Reveal>

            <ul className="mt-10 border-t border-[#183622]/15">
              <li>
                <Reveal delayMs={160}>
                  <a
                    href={`tel:${content.contact.phone.replace(/\s+/g, "")}`}
                    className="group flex items-center gap-4 border-b border-[#183622]/15 py-5 text-[15px] text-[#1E241E]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#183622]/15 text-[#B4842E] transition-all duration-500 group-hover:border-[#183622] group-hover:bg-[#183622] group-hover:text-[#E4C687]">
                      <PhoneIcon className="h-4 w-4" />
                    </span>
                    <span className="transition-transform duration-500 group-hover:translate-x-1.5">
                      {content.contact.phone}
                    </span>
                  </a>
                </Reveal>
              </li>
              <li>
                <Reveal delayMs={220}>
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="group flex items-center gap-4 border-b border-[#183622]/15 py-5 text-[15px] text-[#1E241E]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#183622]/15 text-[#B4842E] transition-all duration-500 group-hover:border-[#183622] group-hover:bg-[#183622] group-hover:text-[#E4C687]">
                      <MailIcon className="h-4 w-4" />
                    </span>
                    <span className="break-all transition-transform duration-500 group-hover:translate-x-1.5">
                      {content.contact.email}
                    </span>
                  </a>
                </Reveal>
              </li>
              <li>
                <Reveal delayMs={280}>
                  <div className="group flex items-center gap-4 border-b border-[#183622]/15 py-5 text-[15px] leading-relaxed text-[#1E241E]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#183622]/15 text-[#B4842E] transition-all duration-500 group-hover:border-[#183622] group-hover:bg-[#183622] group-hover:text-[#E4C687]">
                      <MapPinIcon className="h-4 w-4" />
                    </span>
                    <span>{content.contact.address}</span>
                  </div>
                </Reveal>
              </li>
            </ul>

            <Reveal delayMs={340}>
              <button
                type="button"
                onClick={onOpenContactModal}
                className="btn-gold group mt-10 inline-flex cursor-pointer items-center gap-3 rounded-full py-2 pl-7 pr-2 text-sm font-semibold text-[#1A160B]"
              >
                <span>{content.contact.ctaLabel}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#183622] text-[#E4C687] transition-transform duration-500 group-hover:translate-x-1">
                  <ArrowRightIcon className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                </span>
              </button>
            </Reveal>
          </div>

          <Reveal delayMs={180} className="lg:col-span-3">
            <div className="group relative h-full">
              <div className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-2xl rounded-tl-[3rem] border border-[#C99E48]/50 transition-all duration-700 ease-out group-hover:-bottom-5 group-hover:-right-5 motion-reduce:transition-none" />

              <div className="relative h-[380px] overflow-hidden rounded-2xl rounded-tl-[3rem] shadow-[0_30px_60px_-30px_rgba(24,54,34,0.35)] lg:h-full lg:min-h-[460px]">
                <Image
                  src={content.contact.image.src}
                  alt={content.contact.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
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