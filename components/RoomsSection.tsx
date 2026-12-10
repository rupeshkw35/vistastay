"use client";

import Image from "next/image";
import type { RoomsContent, SiteConfig } from "@/types/content";
import { AreaIcon, ArrowRightIcon, UsersIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface RoomsSectionProps {
  content: RoomsContent;
  decorations: SiteConfig["decorations"];
  contactHref?: string;
}

export function RoomsSection({
  content,
  decorations,
  contactHref = "#contact",
}: RoomsSectionProps) {
  return (
    <section
      id="rooms"
      className="relative overflow-hidden bg-[#FAF6EE] py-10 sm:py-24 lg:py-28"
      aria-labelledby="rooms-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-12 bottom-0 bg-gradient-to-b from-[#F4ECDC]/60 via-[#F6EFE2]/40 to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[#DFB968]/[0.12] blur-3xl" />

      <div className="pointer-events-none absolute -right-8 top-4 z-0 w-36 select-none opacity-80 sm:w-48">
        <Image
          src={decorations.leafRight}
          alt=""
          width={240}
          height={240}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C99E48]/70 sm:w-14" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B4842E]">
              {content.eyebrow}
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C99E48]/70 sm:w-14" />
          </div>

          <h2
            id="rooms-heading"
            className="text-balance break-words font-serif text-3xl font-semibold leading-[1.15] text-[#1E241E] sm:text-4xl lg:text-[44px]"
          >
            {content.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-[15px] leading-relaxed text-[#62645D] sm:text-base">
            {content.subtitle}
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((room, index) => (
            <Reveal key={room.id} delayMs={index * 90}>
              <a
                href={contactHref}
                className="group flex h-full flex-col rounded-3xl bg-[#FFFDF9] p-2.5 ring-1 ring-[#E6DCC8] transition-all duration-500 hover:-translate-y-1.5 hover:ring-[#C99E48]/50 hover:shadow-[0_28px_60px_-28px_rgba(24,54,34,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4842E]"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[1.25rem]">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B1910]/25 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <h3 className="break-words font-serif text-xl font-semibold leading-snug text-[#1E241E] transition-colors duration-300 group-hover:text-[#183622]">
                    {room.name}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-[1.7] text-[#6B6D65]">
                    {room.description}
                  </p>

                  <div className="flex-1" />

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EDE4D2] pt-4">
                    <div className="flex items-center gap-3 text-xs text-[#6E7068]">
                      <span className="inline-flex items-center gap-1.5">
                        <UsersIcon className="h-3.5 w-3.5 text-[#B4842E]" />
                        {room.guests}
                      </span>
                      <span className="h-3 w-px bg-[#D9CFBA]" />
                      <span className="inline-flex items-center gap-1.5">
                        <AreaIcon className="h-3.5 w-3.5 text-[#B4842E]" />
                        {room.size}
                      </span>
                    </div>

                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C99E48]/50 text-[#B4842E] transition-all duration-300 group-hover:border-[#DFB968] group-hover:bg-[#DFB968] group-hover:text-[#1A160B] group-hover:shadow-[0_10px_24px_-8px_rgba(201,158,72,0.8)]"
                      aria-hidden="true"
                    >
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}