/**
 * Central site content. Swap placeholder media/copy here — components read from this file.
 */

export const siteConfig = {
  name: "Global Education Foundation",
  shortName: "GEF",
  description:
    "Global Education Foundation empowers learners, educators and schools to thrive in a fast-changing world.",
};

export type NavItem = { label: string; href: string };

/** Each nav item scrolls to its own section on the homepage (ids must match the section ids). */
export const navItems: NavItem[] = [
  { label: "About Us", href: "/#about-us" },
  { label: "School for Entrepreneurs", href: "/#school-for-entrepreneurs" },
  { label: "Human Intelligence", href: "/#human-intelligence" },
  { label: "Fast Forward for School", href: "/#fast-forward-for-school" },
  { label: "Blogs", href: "/#blogs" },
  { label: "Contact Us", href: "/#contact-us" },
];

export type ConsultationOption = NavItem & { icon: "curriculum" | "edtech" | "books" };

/** Options revealed by the radial "Book a Consultation" button. */
export const consultationOptions: ConsultationOption[] = [
  { label: "Curriculum", href: "/consultation/curriculum", icon: "curriculum" },
  { label: "EdTech", href: "/consultation/edtech", icon: "edtech" },
  { label: "Books", href: "/consultation/books", icon: "books" },
];

export type LoopPanel = { title: string; tag: string; href: string; image: string };

/** Panels in the infinitely looping strip on the homepage. */
export const loopPanels: LoopPanel[] = [
  { tag: "About Us", title: "Who we are", href: "/#about-us", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900" },
  { tag: "School for Entrepreneurs", title: "From Idea to Launch", href: "/#school-for-entrepreneurs", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900" },
  { tag: "School for Entrepreneurs", title: "Manufacturing", href: "/#manufacturing", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900" },
  { tag: "Human Intelligence", title: "Critical thinking", href: "/#human-intelligence", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900" },
  { tag: "Fast Forward for School", title: "Future-ready schools", href: "/#fast-forward-for-school", image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900" },
  { tag: "Blogs", title: "Ideas & insights", href: "/#blogs", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=900" },
  { tag: "Contact Us", title: "Let's talk", href: "/#contact-us", image: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=900" },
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
    cta: { label: "Discover our mission", href: "/#about-us" },
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920",
    alt: "Students collaborating around a laptop",
    title: "School for Entrepreneurs",
    subtitle: "A cohort-based bootcamp that takes you from idea to launch.",
    cta: { label: "Explore the programme", href: "/#school-for-entrepreneurs" },
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920",
    alt: "Children learning together in a bright classroom",
    title: "Human Intelligence",
    subtitle: "Nurturing critical thinking, creativity and empathy — the skills machines can't replace.",
    cta: { label: "Learn more", href: "/#human-intelligence" },
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1920",
    alt: "Students walking through a school campus",
    title: "Fast Forward for School",
    subtitle: "Future-ready transformation for schools and the people who lead them.",
    cta: { label: "See how it works", href: "/#fast-forward-for-school" },
  },
];
