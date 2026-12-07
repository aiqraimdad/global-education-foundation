import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import { LoopingPanels } from "@/components/LoopingPanels";
import { heroSlides, loopPanels, siteConfig } from "@/lib/site";

// TODO: all copy below is sample text — replace with final content.

const stats = [
  { value: "000+", label: "Schools reached" },
  { value: "00k", label: "Learners empowered" },
  { value: "00", label: "Countries" },
];

const bootcampStages = [
  { step: "01", title: "Ideate", body: "Spot real problems in your community and shape them into opportunities." },
  { step: "02", title: "Validate", body: "Talk to users, test assumptions and prove there's demand before you build." },
  { step: "03", title: "Build", body: "Prototype a minimum viable product with mentors and a supportive cohort." },
  { step: "04", title: "Launch", body: "Pitch on Demo Day, get your first customers and plan what comes next." },
];

const manufacturingPoints = [
  "Rapid prototyping with 3D printing, laser cutting and electronics",
  "Design for manufacture: materials, costing and quality",
  "Sourcing, supply chains and working with local makers",
  "Small-batch production and scaling responsibly",
];

const thinkingSteps = [
  { title: "Question", body: "Ask what is really being claimed, by whom, and why." },
  { title: "Analyse", body: "Break problems down, separate facts from assumptions, and look for patterns." },
  { title: "Evaluate", body: "Weigh evidence, spot bias and logical fallacies, and consider other viewpoints." },
  { title: "Decide", body: "Reach reasoned conclusions — and stay open to changing your mind." },
];

const humanSkills = [
  { title: "Creativity", body: "Generating original ideas and connecting concepts across disciplines." },
  { title: "Empathy & collaboration", body: "Understanding others and working well in diverse teams." },
  { title: "Communication", body: "Expressing ideas clearly and persuasively, in writing and in person." },
];

const fastForwardSteps = [
  { title: "Assess", body: "A diagnostic of your school's teaching, technology and culture." },
  { title: "Equip", body: "Training and coaching for leaders and teachers on future-ready practice." },
  { title: "Transform", body: "Implementation support, curriculum redesign and measurable outcomes." },
];

const blogPosts = [
  {
    slug: "why-critical-thinking-matters",
    title: "Why critical thinking matters more than ever in the age of AI",
    excerpt: "When answers are instant, the ability to question them becomes the most valuable skill a student can have.",
    date: "Dec 2, 2026",
    tag: "Human Intelligence",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900",
  },
  {
    slug: "from-idea-to-launch",
    title: "From idea to launch: lessons from our first bootcamp cohort",
    excerpt: "Twelve weeks, thirty founders and one Demo Day. Here's what our students learned about building something real.",
    date: "Nov 18, 2026",
    tag: "School for Entrepreneurs",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900",
  },
  {
    slug: "future-ready-schools",
    title: "Five signs your school is ready to fast-forward",
    excerpt: "A practical checklist for school leaders planning their next stage of transformation.",
    date: "Nov 4, 2026",
    tag: "Fast Forward for School",
    image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=900",
  },
];

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-sm font-semibold tracking-widest uppercase ${light ? "text-amber-300" : "text-amber-600"}`}>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <HeroCarousel slides={heroSlides} />

      <LoopingPanels panels={loopPanels} />

      {/* About Us */}
      <section id="about-us" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>About us</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Preparing every learner for the future — not the past.
            </h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-navy-900/75">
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

        <dl className="mt-16 grid gap-6 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-navy-900/5">
              <dt className="text-sm text-navy-900/60">{s.label}</dt>
              <dd className="mt-2 font-display text-4xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* School for Entrepreneurs */}
      <section id="school-for-entrepreneurs" className="scroll-mt-20 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>School for Entrepreneurs</Eyebrow>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Where young founders learn by building
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-navy-900/70">
            Practical, hands-on entrepreneurship education that turns curiosity into ventures with real-world impact.
          </p>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <article id="cohort-bootcamp" className="scroll-mt-24 rounded-3xl bg-cream p-8 ring-1 ring-navy-900/5 sm:p-10">
              <h3 className="font-display text-2xl font-semibold sm:text-3xl">Cohort-Based Bootcamp</h3>
              <p className="mt-1 font-semibold text-amber-600">From Idea to Launch</p>
              <p className="mt-4 text-navy-900/70">
                A 12-week, cohort-based bootcamp where students take an idea from idea to launch — learning alongside
                peers, guided by mentors and founders who&apos;ve done it before.
              </p>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {bootcampStages.map((s) => (
                  <li key={s.step} className="rounded-2xl bg-white p-5 ring-1 ring-navy-900/5">
                    <span className="font-display text-sm font-semibold text-amber-600">{s.step}</span>
                    <p className="mt-1 font-semibold">{s.title}</p>
                    <p className="mt-1 text-sm text-navy-900/65">{s.body}</p>
                  </li>
                ))}
              </ol>
            </article>

            <article
              id="manufacturing"
              className="relative scroll-mt-24 overflow-hidden rounded-3xl bg-navy-900 p-8 text-white sm:p-10"
            >
              <Image
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200"
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover opacity-25"
              />
              <div className="relative">
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">Manufacturing</h3>
                <p className="mt-1 font-semibold text-amber-300">From prototype to product</p>
                <p className="mt-4 text-white/80">
                  Great ideas need to be made. Our manufacturing track gives students the skills to design, prototype
                  and produce physical products — responsibly and at scale.
                </p>
                <ul className="mt-8 space-y-3">
                  {manufacturingPoints.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-amber-400" />
                      <span className="text-white/90">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Human Intelligence */}
      <section id="human-intelligence" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Eyebrow>Human Intelligence</Eyebrow>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
          The skills machines can&apos;t replace
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-navy-900/70">
          As AI takes on more routine work, what makes us human matters more than ever. Human Intelligence develops the
          thinking, creativity and empathy every learner needs.
        </p>

        <div className="mt-14 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-navy-900/5 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h3 className="font-display text-2xl font-semibold sm:text-3xl">Critical thinking</h3>
              <p className="mt-4 text-navy-900/70">
                Critical thinking is the ability to analyse information objectively and make reasoned judgements. We
                teach students to question sources, recognise bias, evaluate evidence and build sound arguments — so
                they can navigate misinformation and make better decisions in school and in life.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
              {thinkingSteps.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-cream p-5">
                  <span className="grid size-8 place-items-center rounded-full bg-navy-900 text-sm font-semibold text-amber-400">
                    {i + 1}
                  </span>
                  <p className="mt-3 font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm text-navy-900/65">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {humanSkills.map((s) => (
            <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-navy-900/65">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fast Forward for School */}
      <section id="fast-forward-for-school" className="scroll-mt-20 bg-navy-800 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow light>Fast Forward for School</Eyebrow>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Future-ready transformation for whole schools
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-white/75">
            A structured programme that helps school leaders and teachers modernise teaching, adopt the right
            technology and build a culture of innovation.
          </p>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {fastForwardSteps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
                <span className="font-display text-4xl font-semibold text-amber-400">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-white/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Blogs */}
      <section id="blogs" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Blogs</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Ideas &amp; insights</h2>
          </div>
          <Link href="/blogs" className="font-semibold text-navy-700 hover:text-amber-600">
            View all posts <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="group">
              <Link href={`/blogs/${post.slug}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-xs font-semibold tracking-widest text-amber-600 uppercase">{post.tag}</p>
                <h3 className="mt-2 font-display text-xl font-semibold group-hover:text-navy-700">{post.title}</h3>
                <p className="mt-2 text-navy-900/65">{post.excerpt}</p>
                <p className="mt-3 text-sm text-navy-900/50">{post.date}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Contact Us */}
      <section id="contact-us" className="scroll-mt-20 bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Eyebrow>Contact us</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Let&apos;s talk</h2>
            <p className="mt-4 max-w-md text-lg text-navy-900/70">
              Whether you&apos;re a school, an educator or a partner, we&apos;d love to hear from you. Book a
              consultation using the button at the bottom of the screen, or reach us directly.
            </p>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2">
            {[
              { label: "Email", value: "hello@example.org" },
              { label: "Phone", value: "+00 000 000 0000" },
              { label: "Address", value: "123 Placeholder Street, City, Country" },
              { label: "Office hours", value: "Mon – Fri, 9:00 – 17:00" },
            ].map((c) => (
              <div key={c.label} className="rounded-2xl bg-cream p-6">
                <dt className="text-sm text-navy-900/60">{c.label}</dt>
                <dd className="mt-1 font-semibold">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
