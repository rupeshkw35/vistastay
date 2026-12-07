"use client";

import { useState } from "react";
import type { RoomItem, SiteContent } from "@/types/content";
import { AboutSection } from "./AboutSection";
import { AmenitiesSection } from "./AmenitiesSection";
import { ContactSection } from "./ContactSection";
import { DiningSection } from "./DiningSection";
import { FaqSection } from "./FaqSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import {
  BookingModal,
  DiningModal,
  RoomDetailModal,
} from "./InteractiveModals";
import { Navbar } from "./Navbar";
import { RoomsSection } from "./RoomsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";

interface VistaStayClientProps {
  content: SiteContent;
}

export function VistaStayClient({ content }: VistaStayClientProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingRoomName, setBookingRoomName] = useState<string | undefined>(
    undefined
  );
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(null);
  const [diningOpen, setDiningOpen] = useState(false);

  const openBooking = (roomName?: string) => {
    setBookingRoomName(roomName);
    setBookingOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EE]">
      <Navbar
        site={content.site}
        header={content.header}
      />

      <main className="flex-1">
        <HeroSection
          content={content.hero}
          onBookNow={() => openBooking()}
        />

        <AboutSection
          content={content.about}
          decorations={content.site.decorations}
        />

        <RoomsSection
          content={content.rooms}
          decorations={content.site.decorations}
          // onSelectRoom={(room) => setSelectedRoom(room)}
        />

        <AmenitiesSection content={content.amenities} />

        <DiningSection
          content={content.dining}
          decorations={content.site.decorations}
          onOpenDining={() => setDiningOpen(true)}
        />

        <WhyChooseUsSection content={content.whyChooseUs} />

        <TestimonialsSection
          content={content.testimonials}
          decorations={content.site.decorations}
        />

        <FaqSection content={content.faqContact.faq} />

        <ContactSection
          content={content.faqContact.contact}
          formCopy={content.modals.contact}
        />
      </main>

      <FooterSection site={content.site} content={content.footer} />

      {/* Interactive Modals */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        modals={content.modals.booking}
        rooms={content.rooms.items}
        initialRoomName={bookingRoomName}
      />

      <RoomDetailModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onBookRoom={(roomName) => openBooking(roomName)}
        bookLabel={content.header.ctaButton.label}
      />

      <DiningModal
        isOpen={diningOpen}
        onClose={() => setDiningOpen(false)}
        dining={content.dining}
        modalCopy={content.modals.dining}
        onBookTable={() => openBooking()}
      />
    </div>
  );
}
