import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import { heroSlides, siteConfig } from "@/lib/site";

const programmes = [
  {
    title: "School for Entrepreneurs",
    href: "/school-for-entrepreneurs",
    body: "Hands-on venture building that turns students' ideas into real projects with real impact.",
  },
  {
    title: "Human Intelligence",
    href: "/human-intelligence",
    body: "Developing empathy, creativity, collaboration and critical thinking for an AI-shaped world.",
  },
  {
    title: "Fast Forward for School",
    href: "/fast-forward-for-school",
    body: "A transformation programme helping school leaders and teachers become future-ready.",
  },
];

const stats = [
  { value: "000+", label: "Schools reached" },
  { value: "00k", label: "Learners empowered" },
  { value: "00", label: "Countries" },
];

export default function Home() {
  return (
    <>
      <HeroCarousel slides={heroSlides} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest text-amber-600 uppercase">Our mission</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Preparing every learner for the future — not the past.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-navy-900/75">
            {siteConfig.name} partners with schools, educators and communities to reimagine learning.
            {/* TODO: replace with final mission copy */} Placeholder copy — replace with your organisation&apos;s
            story, values and the change you want to create.
          </p>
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

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-widest text-amber-600 uppercase">Programmes</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
            Three pathways to future-ready education
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {programmes.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group flex flex-col rounded-2xl bg-cream p-8 ring-1 ring-navy-900/5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 flex-1 text-navy-900/70">{p.body}</p>
                <span className="mt-6 font-semibold text-navy-700 group-hover:text-amber-600">
                  Learn more <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-800 py-20 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Ready to fast-forward your school?</h2>
            <p className="mt-3 text-white/75">Talk to our team about the right programme for your learners.</p>
          </div>
          <Link
            href="/contact-us"
            className="shrink-0 rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white hover:text-navy-900"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
