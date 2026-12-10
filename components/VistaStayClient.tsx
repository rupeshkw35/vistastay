"use client";

import type { SiteContent } from "@/types/content";
import { AboutSection } from "./AboutSection";
import { AmenitiesSection } from "./AmenitiesSection";
import { ContactSection } from "./ContactSection";
import { DiningSection } from "./DiningSection";
import { FaqSection } from "./FaqSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { RoomsSection } from "./RoomsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";

interface VistaStayClientProps {
  content: SiteContent;
}

export function VistaStayClient({ content }: VistaStayClientProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EE]">
      <Navbar
        site={content.site}
        header={content.header}
      />

      <main className="flex-1">
        <HeroSection content={content.hero} />

        <AboutSection
          content={content.about}
          decorations={content.site.decorations}
        />

        <RoomsSection
          content={content.rooms}
          decorations={content.site.decorations}
        />

        <AmenitiesSection content={content.amenities} />

        <DiningSection
          content={content.dining}
          decorations={content.site.decorations}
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
    </div>
  );
}
