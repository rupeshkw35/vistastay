export interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; href: string }[];
}

export interface SiteConfig {
  title: string;
  description: string;
  brandName: string;
  brandTagline: string;
  logo: {
    src: string;
    alt: string;
  };
  decorations: {
    leafLeft: string;
    leafRight: string;
  };
}

export interface HeaderContent {
  navLinks: NavLink[];
  ctaButton: {
    label: string;
    href: string;
  };
}

export interface HeroContent {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  backgroundImage: string;
  backgroundAlt: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  highlights: string[];
  images: {
    main: { src: string; alt: string };
    topRight: { src: string; alt: string };
    bottomRight: { src: string; alt: string };
  };
}

export interface RoomItem {
  id: string;
  name: string;
  guests: string;
  size: string;
  pricePerNight: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
}

export interface RoomsContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: RoomItem[];
}

export interface AmenityItem {
  id: string;
  name: string;
  icon: "pool" | "spa" | "fitness" | "wifi" | "parking";
  description: string;
}

export interface AmenitiesContent {
  eyebrow: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  items: AmenityItem[];
}

export interface DiningContent {
  eyebrow: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  image: {
    src: string;
    alt: string;
  };
  highlights: {
    name: string;
    hours: string;
    cuisine: string;
  }[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  icon: "diamond" | "dining" | "star" | "leaf";
  description: string;
}

export interface WhyChooseUsContent {
  eyebrow: string;
  title: string;
  items: WhyChooseUsItem[];
  image: {
    src: string;
    alt: string;
  };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  date: string;
  rating: number;
  initials: string;
  avatar: string;
}

export interface TestimonialsContent {
  eyebrow: string;
  title: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqContactContent {
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phone: string;
    email: string;
    address: string;
    ctaLabel: string;
    image: {
      src: string;
      alt: string;
    };
  };
}

export interface FooterContent {
  description: string;
  quickLinksTitle: string;
  quickLinks: { label: string; href: string }[];
  servicesTitle: string;
  services: { label: string; href: string }[];
  followUsTitle: string;
  socials: {
    name: string;
    icon: "facebook" | "instagram" | "youtube" | "linkedin";
    href: string;
  }[];
  copyright: string;
  poweredBy: {
    label: string;
    name: string;
    href: string;
  };
}

export interface ModalsContent {
  booking: {
    title: string;
    subtitle: string;
    checkInLabel: string;
    checkOutLabel: string;
    guestsLabel: string;
    roomLabel: string;
    nameLabel: string;
    emailLabel: string;
    submitLabel: string;
    successTitle: string;
    successMessage: string;
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitLabel: string;
    successTitle: string;
    successMessage: string;
  };
  dining: {
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
}

export interface SiteContent {
  site: SiteConfig;
  header: HeaderContent;
  hero: HeroContent;
  about: AboutContent;
  rooms: RoomsContent;
  amenities: AmenitiesContent;
  dining: DiningContent;
  whyChooseUs: WhyChooseUsContent;
  testimonials: TestimonialsContent;
  faqContact: FaqContactContent;
  footer: FooterContent;
  modals: ModalsContent;
}
