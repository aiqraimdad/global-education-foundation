import Link from "next/link";
import { siteConfig } from "@/lib/site";

/** Floating "Book a Consultation" button pinned to the bottom-left of the viewport. */
export function ConsultationFab() {
  return (
    <Link
      href={siteConfig.consultationHref}
      className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-navy-900 shadow-xl shadow-black/25 ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-6 sm:left-6 sm:px-6 sm:py-3.5 sm:text-base"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path strokeLinecap="round" d="M3 10h18M8 3v4M16 3v4" />
      </svg>
      Book a Consultation
    </Link>
  );
}
