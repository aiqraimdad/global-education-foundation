import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-navy-900 px-4 pt-20 text-center text-white">
      <div className="max-w-lg">
        <p className="text-sm font-semibold tracking-widest text-amber-400 uppercase">Coming soon</p>
        <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">This page is on its way</h1>
        <p className="mt-4 text-white/75">We&apos;re still building this part of the site. Check back soon.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-amber-400 px-6 py-3 font-semibold text-navy-900 hover:bg-amber-300"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
