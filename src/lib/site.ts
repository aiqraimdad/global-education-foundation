/**
 * Central site content. Swap placeholder media/copy here — components read from this file.
 */

export const siteConfig = {
  name: "Global Education Foundation",
  shortName: "GEF",
  description:
    "Global Education Foundation empowers learners, educators and schools to thrive in a fast-changing world.",
  consultationHref: "/contact-us#book-consultation",
};

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "About Us", href: "/about-us" },
  { label: "School for Entrepreneurs", href: "/school-for-entrepreneurs" },
  { label: "Human Intelligence", href: "/human-intelligence" },
  { label: "Fast Forward for School", href: "/fast-forward-for-school" },
  { label: "Contact Us", href: "/contact-us" },
];

export type HeroSlide =
  | {
      type: "video";
      src: string;
      poster?: string;
      title: string;
      subtitle: string;
      cta?: NavItem;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      title: string;
      subtitle: string;
      cta?: NavItem;
    };

/** Duration (ms) each image slide stays on screen. Video slides advance when the video ends. */
export const IMAGE_SLIDE_DURATION = 6000;

// TODO: replace placeholders with final brand video & photography.
export const heroSlides: HeroSlide[] = [
  {
    type: "video",
    src: "/videos/hero-placeholder.mp4",
    title: "Education for a world in motion",
    subtitle:
      "We help schools, educators and young people build the skills that matter for tomorrow.",
    cta: { label: "Discover our mission", href: "/about-us" },
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920",
    alt: "Students collaborating around a laptop",
    title: "School for Entrepreneurs",
    subtitle: "Turning curiosity into ventures that create real-world impact.",
    cta: { label: "Explore the programme", href: "/school-for-entrepreneurs" },
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920",
    alt: "Children learning together in a bright classroom",
    title: "Human Intelligence",
    subtitle: "Nurturing empathy, creativity and critical thinking — the skills machines can't replace.",
    cta: { label: "Learn more", href: "/human-intelligence" },
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1920",
    alt: "Students walking through a school campus",
    title: "Fast Forward for School",
    subtitle: "Future-ready transformation for schools and the people who lead them.",
    cta: { label: "See how it works", href: "/fast-forward-for-school" },
  },
];
