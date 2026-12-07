import Image from "next/image";
import Link from "next/link";
import { FullPagePanels, type Panel } from "@/components/FullPagePanels";
import { HeroCarousel } from "@/components/HeroCarousel";
import { heroSlides, navItems, siteConfig } from "@/lib/site";

// TODO: all copy below is sample text — replace with final content.

const stats = [
  { value: "000+", label: "Schools reached" },
  { value: "00k", label: "Learners empowered" },
  { value: "00", label: "Countries" },
];

const bootcampStages = [
  { step: "01", title: "Ideate", body: "Spot real problems and shape them into opportunities." },
  { step: "02", title: "Validate", body: "Test assumptions and prove demand before you build." },
  { step: "03", title: "Build", body: "Prototype an MVP with mentors and your cohort." },
  { step: "04", title: "Launch", body: "Pitch on Demo Day and win your first customers." },
];

const manufacturingPoints = [
  "Rapid prototyping: 3D printing, laser cutting, electronics",
  "Design for manufacture: materials, costing, quality",
  "Sourcing, supply chains and local makers",
  "Small-batch production and scaling responsibly",
];

const thinkingSteps = [
  { title: "Question", body: "Ask what is really being claimed, by whom, and why." },
  { title: "Analyse", body: "Separate facts from assumptions and look for patterns." },
  { title: "Evaluate", body: "Weigh evidence, spot bias and consider other viewpoints." },
  { title: "Decide", body: "Reach reasoned conclusions — and stay open to new evidence." },
];

const humanSkills = ["Creativity", "Empathy & collaboration", "Communication"];

const fastForwardSteps = [
  { title: "Assess", body: "A diagnostic of your school's teaching, technology and culture." },
  { title: "Equip", body: "Training and coaching for leaders and teachers on future-ready practice." },
  { title: "Transform", body: "Implementation support, curriculum redesign and measurable outcomes." },
];

const blogPosts = [
  {
    slug: "why-critical-thinking-matters",
    title: "Why critical thinking matters more than ever in the age of AI",
    date: "Dec 2, 2026",
    tag: "Human Intelligence",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900",
  },
  {
    slug: "from-idea-to-launch",
    title: "From idea to launch: lessons from our first bootcamp cohort",
    date: "Nov 18, 2026",
    tag: "School for Entrepreneurs",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900",
  },
  {
    slug: "future-ready-schools",
    title: "Five signs your school is ready to fast-forward",
    date: "Nov 4, 2026",
    tag: "Fast Forward for School",
    image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=900",
  },
];

const contactDetails = [
  { label: "Email", value: "hello@example.org" },
  { label: "Phone", value: "+00 000 000 0000" },
  { label: "Address", value: "123 Placeholder Street, City, Country" },
  { label: "Office hours", value: "Mon – Fri, 9:00 – 17:00" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p data-reveal className="text-sm font-semibold tracking-widest text-lavender-deep uppercase">
      {children}
    </p>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 data-reveal className="mt-3 max-w-3xl font-display text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
      {children}
    </h2>
  );
}

const card = "rounded-3xl bg-white/70 ring-1 ring-ink/5 backdrop-blur-sm";

const panels: Panel[] = [
  {
    id: "home",
    label: "Home",
    bg: "bg-ink",
    bleed: true,
    content: <HeroCarousel slides={heroSlides} />,
  },
  {
    id: "about-us",
    label: "About Us",
    bg: "bg-cream",
    content: (
      <>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div>
            <Eyebrow>About us</Eyebrow>
            <Heading>Preparing every learner for the future — not the past.</Heading>
          </div>
          <div data-reveal className="space-y-4 text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>
              {siteConfig.name} partners with schools, educators and communities to reimagine learning for a world
              shaped by technology, entrepreneurship and rapid change.
            </p>
            <p>
              We design programmes that build practical skills, nurture uniquely human strengths and help schools
              transform from the inside out.
            </p>
          </div>
        </div>
        <dl className="mt-10 grid gap-4 sm:grid-cols-3 lg:mt-14 lg:gap-6">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              className={`rounded-3xl p-6 lg:p-8 ${["bg-lavender", "bg-mint", "bg-peach"][i]}`}
            >
              <dt className="text-sm text-ink/60">{s.label}</dt>
              <dd className="mt-1 font-display text-4xl font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
  },
  {
    id: "school-for-entrepreneurs",
    label: "School for Entrepreneurs",
    bg: "bg-lavender",
    content: (
      <>
        <Eyebrow>School for Entrepreneurs</Eyebrow>
        <Heading>Where young founders learn by building</Heading>
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-2">
          <article id="cohort-bootcamp" data-reveal className={`${card} scroll-mt-24 p-6 sm:p-8`}>
            <h3 className="font-display text-2xl font-bold">Cohort-Based Bootcamp</h3>
            <p className="mt-1 font-semibold text-lavender-deep">From Idea to Launch</p>
            <p className="mt-3 text-ink/70">
              A 12-week bootcamp where students take an idea from idea to launch, learning alongside a cohort of peers
              and mentors who&apos;ve done it before.
            </p>
            <ol className="mt-6 grid grid-cols-2 gap-3">
              {bootcampStages.map((s) => (
                <li key={s.step} className="rounded-2xl bg-lavender p-4">
                  <span className="text-xs font-bold text-lavender-deep">{s.step}</span>
                  <p className="font-semibold">{s.title}</p>
                  <p className="mt-0.5 text-sm text-ink/65">{s.body}</p>
                </li>
              ))}
            </ol>
          </article>

          <article id="manufacturing" data-reveal className={`${card} scroll-mt-24 overflow-hidden`}>
            <div className="relative h-40 sm:h-48">
              <Image
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200"
                alt="Hands sketching a product design beside prototyping tools"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold">Manufacturing</h3>
              <p className="mt-1 font-semibold text-lavender-deep">From prototype to product</p>
              <ul className="mt-4 space-y-2">
                {manufacturingPoints.map((p) => (
                  <li key={p} className="flex gap-3 text-ink/80">
                    <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-peach-deep" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </>
    ),
  },
  {
    id: "human-intelligence",
    label: "Human Intelligence",
    bg: "bg-mint",
    content: (
      <>
        <Eyebrow>Human Intelligence</Eyebrow>
        <Heading>The skills machines can&apos;t replace</Heading>
        <div data-reveal className={`${card} mt-8 p-6 sm:p-8 lg:mt-10`}>
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h3 className="font-display text-2xl font-bold">Critical thinking</h3>
              <p className="mt-3 text-ink/70">
                The ability to analyse information objectively and make reasoned judgements. Students learn to question
                sources, recognise bias, evaluate evidence and build sound arguments — so they can navigate
                misinformation and make better decisions in school and in life.
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-3">
              {thinkingSteps.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-mint p-4">
                  <span className="grid size-7 place-items-center rounded-full bg-ink text-xs font-bold text-mint">
                    {i + 1}
                  </span>
                  <p className="mt-2 font-semibold">{s.title}</p>
                  <p className="mt-0.5 text-sm text-ink/65">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <ul data-reveal className="mt-4 flex flex-wrap gap-2">
          {humanSkills.map((s) => (
            <li key={s} className="rounded-full bg-mint-mid px-4 py-2 text-sm font-semibold">
              {s}
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "fast-forward-for-school",
    label: "Fast Forward for School",
    bg: "bg-peach",
    content: (
      <>
        <Eyebrow>Fast Forward for School</Eyebrow>
        <Heading>Future-ready transformation for whole schools</Heading>
        <p data-reveal className="mt-4 max-w-2xl text-base text-ink/75 sm:text-lg">
          A structured programme that helps school leaders and teachers modernise teaching, adopt the right technology
          and build a culture of innovation.
        </p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3 lg:mt-12 lg:gap-6">
          {fastForwardSteps.map((s, i) => (
            <li key={s.title} data-reveal className={`${card} p-6 lg:p-8`}>
              <span className="font-display text-4xl font-bold text-peach-deep">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
              <p className="mt-1 text-ink/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    id: "blogs",
    label: "Blogs",
    bg: "bg-sky",
    content: (
      <>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Blogs</Eyebrow>
            <Heading>Ideas &amp; insights</Heading>
          </div>
          <Link data-reveal href="/blogs" className="font-semibold text-lavender-deep hover:underline">
            View all posts <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3 lg:mt-10">
          {blogPosts.map((post) => (
            <article key={post.slug} data-reveal className={`${card} group overflow-hidden`}>
              <Link href={`/blogs/${post.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-widest text-lavender-deep uppercase">{post.tag}</p>
                  <h3 className="mt-2 font-display text-lg leading-snug font-bold">{post.title}</h3>
                  <p className="mt-2 text-sm text-ink/55">{post.date}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "contact-us",
    label: "Contact Us",
    bg: "bg-blush",
    content: (
      <>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Contact us</Eyebrow>
            <Heading>Let&apos;s talk</Heading>
            <p data-reveal className="mt-4 max-w-md text-base text-ink/75 sm:text-lg">
              Whether you&apos;re a school, an educator or a partner, we&apos;d love to hear from you. Book a
              consultation with the button in the corner, or reach us directly.
            </p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {contactDetails.map((c) => (
              <div key={c.label} data-reveal className={`${card} p-5`}>
                <dt className="text-sm text-ink/60">{c.label}</dt>
                <dd className="mt-1 font-semibold">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <footer data-reveal className="mt-12 flex flex-col gap-4 border-t border-ink/10 pt-6 text-sm text-ink/60 md:flex-row md:items-center md:justify-between">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </footer>
      </>
    ),
  },
];

export default function Home() {
  return <FullPagePanels panels={panels} />;
}
