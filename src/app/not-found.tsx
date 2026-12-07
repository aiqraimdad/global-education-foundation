import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[100dvh] place-items-center bg-lavender px-4 pt-20 text-center">
      <div className="max-w-lg">
        <p className="text-sm font-semibold tracking-widest text-lavender-deep uppercase">Coming soon</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">This page is on its way</h1>
        <p className="mt-4 text-ink/70">We&apos;re still building this part of the site. Check back soon.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-peach-mid px-6 py-3 font-semibold text-ink hover:bg-peach-deep"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
