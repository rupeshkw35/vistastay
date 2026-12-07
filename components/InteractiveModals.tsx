"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import type {
  DiningContent,
  ModalsContent,
  RoomItem,
} from "@/types/content";
import { AreaIcon, ArrowRightIcon, CloseIcon, UsersIcon } from "./Icons";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  modals: ModalsContent["booking"];
  rooms: RoomItem[];
  initialRoomName?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  modals,
  rooms,
  initialRoomName,
}: BookingModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="animate-modal relative w-full max-w-lg rounded-3xl border border-[#C99E48]/35 bg-[#FAF6EE] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE6D4] text-[#1E241E] transition-colors hover:bg-[#DFB968]/40 cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#183622] text-[#DFB968]">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#1E241E]">
              {modals.successTitle}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#62645D]">
              {modals.successMessage}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn-gold mt-6 rounded-full px-7 py-2.5 text-sm font-semibold text-[#1A160B] cursor-pointer"
            >
              OK
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E241E]">
              {modals.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#62645D]">{modals.subtitle}</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                    {modals.checkInLabel}
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                    {modals.checkOutLabel}
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                    {modals.roomLabel}
                  </label>
                  <select
                    defaultValue={initialRoomName || rooms[0]?.name}
                    className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                  >
                    {rooms.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.name} ({room.pricePerNight})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                    {modals.guestsLabel}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    defaultValue={2}
                    required
                    className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                    {modals.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                    {modals.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-gold mt-2 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-[#1A160B] cursor-pointer"
              >
                <span>{modals.submitLabel}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface RoomDetailModalProps {
  room: RoomItem | null;
  onClose: () => void;
  onBookRoom: (roomName: string) => void;
  bookLabel: string;
}

export function RoomDetailModal({
  room,
  onClose,
  onBookRoom,
  bookLabel,
}: RoomDetailModalProps) {
  if (!room) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#C99E48]/35 bg-[#FAF6EE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75 cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        <div className="relative h-60 w-full">
          <Image
            src={room.image}
            alt={room.alt}
            fill
            sizes="600px"
            className="object-cover"
          />
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E241E]">
              {room.name}
            </h3>
            <span className="font-serif text-xl font-semibold text-[#B4842E]">
              {room.pricePerNight}
            </span>
          </div>

          <div className="mt-2 flex items-center gap-4 text-xs font-medium text-[#62645D]">
            <span className="inline-flex items-center gap-1.5">
              <UsersIcon className="w-3.5 h-3.5 text-[#B4842E]" />
              {room.guests}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <AreaIcon className="w-3.5 h-3.5 text-[#B4842E]" />
              {room.size}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#52544E]">
            {room.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {room.features.map((feat) => (
              <span
                key={feat}
                className="rounded-full border border-[#DFD4BE] bg-white px-3 py-1 text-xs font-medium text-[#183622]"
              >
                {feat}
              </span>
            ))}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                const name = room.name;
                onClose();
                onBookRoom(name);
              }}
              className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-[#1A160B] cursor-pointer"
            >
              <span>{bookLabel}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  modals: ModalsContent["contact"];
}

export function ContactModal({ isOpen, onClose, modals }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="animate-modal relative w-full max-w-md rounded-3xl border border-[#C99E48]/35 bg-[#FAF6EE] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE6D4] text-[#1E241E] transition-colors hover:bg-[#DFB968]/40 cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#183622] text-[#DFB968]">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#1E241E]">
              {modals.successTitle}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#62645D]">
              {modals.successMessage}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn-gold mt-6 rounded-full px-7 py-2.5 text-sm font-semibold text-[#1A160B] cursor-pointer"
            >
              OK
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E241E]">
              {modals.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#62645D]">{modals.subtitle}</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                  {modals.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                  {modals.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                  {modals.subjectLabel}
                </label>
                <input
                  type="text"
                  required
                  className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#183622] uppercase">
                  {modals.messageLabel}
                </label>
                <textarea
                  rows={3}
                  required
                  className="w-full rounded-xl border border-[#DFD4BE] bg-white px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#C99E48] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-gold mt-2 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-[#1A160B] cursor-pointer"
              >
                <span>{modals.submitLabel}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface DiningModalProps {
  isOpen: boolean;
  onClose: () => void;
  dining: DiningContent;
  modalCopy: ModalsContent["dining"];
  onBookTable: () => void;
}

export function DiningModal({
  isOpen,
  onClose,
  dining,
  modalCopy,
  onBookTable,
}: DiningModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal relative w-full max-w-lg rounded-3xl border border-[#C99E48]/35 bg-[#FAF6EE] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE6D4] text-[#1E241E] transition-colors hover:bg-[#DFB968]/40 cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E241E]">
          {modalCopy.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#62645D]">{modalCopy.subtitle}</p>

        <div className="mt-6 space-y-3.5">
          {dining.highlights.map((venue) => (
            <div
              key={venue.name}
              className="rounded-2xl border border-[#E6DCC8] bg-white p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-lg font-semibold text-[#183622]">
                  {venue.name}
                </h4>
                <span className="rounded-full bg-[#F8EFE0] px-2.5 py-0.5 text-xs font-medium text-[#B4842E]">
                  {venue.hours}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#62645D]">{venue.cuisine}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onBookTable();
          }}
          className="btn-forest mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-medium text-white cursor-pointer"
        >
          <span>{modalCopy.ctaLabel}</span>
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
