"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import type { FaqContactContent, ModalsContent } from "@/types/content";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface ContactSectionProps {
  content: FaqContactContent["contact"];
  formCopy: ModalsContent["contact"];
}

const splitAccent = (title: string) => {
  const words = title.trim().split(" ");
  const accent = words.length > 1 ? words.pop() : null;
  return { lead: words.join(" "), accent };
};

export function ContactSection({ content, formCopy }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const contactTitle = splitAccent(content.title);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6EE] via-[#F7F0E2] to-[#FAF6EE] py-10 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Contact Info + Framed Image */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="h-px w-12 bg-[#C99E48]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B4842E]">
                    {content.eyebrow}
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
                  {content.subtitle}
                </p>
              </Reveal>

              <ul className="mt-8 border-t border-[#183622]/15">
                <li>
                  <Reveal delayMs={80}>
                    <a
                      href={`tel:${content.phone.replace(/\s+/g, "")}`}
                      className="group flex items-center gap-4 border-b border-[#183622]/15 py-4 text-[15px] text-[#1E241E]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#183622]/15 text-[#B4842E] transition-all duration-500 group-hover:border-[#183622] group-hover:bg-[#183622] group-hover:text-[#E4C687]">
                        <PhoneIcon className="h-4 w-4" />
                      </span>
                      <span className="transition-transform duration-500 group-hover:translate-x-1.5">
                        {content.phone}
                      </span>
                    </a>
                  </Reveal>
                </li>
                <li>
                  <Reveal delayMs={140}>
                    <a
                      href={`mailto:${content.email}`}
                      className="group flex items-center gap-4 border-b border-[#183622]/15 py-4 text-[15px] text-[#1E241E]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#183622]/15 text-[#B4842E] transition-all duration-500 group-hover:border-[#183622] group-hover:bg-[#183622] group-hover:text-[#E4C687]">
                        <MailIcon className="h-4 w-4" />
                      </span>
                      <span className="break-all transition-transform duration-500 group-hover:translate-x-1.5">
                        {content.email}
                      </span>
                    </a>
                  </Reveal>
                </li>
                <li>
                  <Reveal delayMs={200}>
                    <div className="group flex items-center gap-4 border-b border-[#183622]/15 py-4 text-[15px] leading-relaxed text-[#1E241E]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#183622]/15 text-[#B4842E] transition-all duration-500 group-hover:border-[#183622] group-hover:bg-[#183622] group-hover:text-[#E4C687]">
                        <MapPinIcon className="h-4 w-4" />
                      </span>
                      <span>{content.address}</span>
                    </div>
                  </Reveal>
                </li>
              </ul>
            </div>

            <Reveal delayMs={220}>
              <div className="group relative">
                <div className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-2xl rounded-tl-[2.5rem] border border-[#C99E48]/50 transition-all duration-700 ease-out group-hover:-bottom-4 group-hover:-right-4 motion-reduce:transition-none" />
                <div className="relative h-56 overflow-hidden rounded-2xl rounded-tl-[2.5rem] shadow-[0_24px_50px_-24px_rgba(24,54,34,0.35)] sm:h-64">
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

          {/* Right Column: Inline Contact Form Card */}
          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-3xl border border-[#C99E48]/30 bg-[#FFFDF9] p-7 shadow-[0_24px_60px_-30px_rgba(24,54,34,0.18)] sm:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#183622] text-[#DFB968]">
                    <svg
                      className="h-8 w-8"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1E241E] sm:text-3xl">
                    {formCopy.successTitle}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#62645D]">
                    {formCopy.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-gold mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-[#1A160B]"
                  >
                    <span>{formCopy.submitLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#1E241E] sm:text-[1.85rem]">
                      {formCopy.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#62645D]">
                      {formCopy.subtitle}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183622]"
                        >
                          {formCopy.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          className="w-full rounded-xl border border-[#DFD4BE] bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#1E241E] transition-colors focus:border-[#C99E48] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183622]"
                        >
                          {formCopy.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          className="w-full rounded-xl border border-[#DFD4BE] bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#1E241E] transition-colors focus:border-[#C99E48] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183622]"
                      >
                        {formCopy.subjectLabel}
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        className="w-full rounded-xl border border-[#DFD4BE] bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#1E241E] transition-colors focus:border-[#C99E48] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183622]"
                      >
                        {formCopy.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        className="w-full resize-none rounded-xl border border-[#DFD4BE] bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#1E241E] transition-colors focus:border-[#C99E48] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="btn-gold group inline-flex cursor-pointer items-center gap-3 rounded-full py-2 pl-7 pr-2 text-sm font-semibold text-[#1A160B]"
                      >
                        <span>{formCopy.submitLabel}</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#183622] text-[#E4C687] transition-transform duration-500 group-hover:translate-x-1">
                          <ArrowRightIcon className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                        </span>
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
