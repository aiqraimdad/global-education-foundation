"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { consultationOptions, type ConsultationOption } from "@/lib/site";

gsap.registerPlugin(useGSAP);

/** Arc the options fan out along (degrees; 90 = straight up, 180 = left). Bottom-right FAB → up/left quarter. */
const ANGLES = [90, 122, 154];

/**
 * Floating "Book a Consultation" button (bottom-right) that opens a GSAP-animated radial menu.
 */
export function ConsultationFab() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-radial-item]");
      const mm = gsap.matchMedia();

      mm.add(
        {
          small: "(max-width: 639px)",
          large: "(min-width: 640px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { small, reduce } = ctx.conditions as { small: boolean; reduce: boolean };
          const radius = small ? 125 : 150;

          gsap.set(items, { x: 0, y: 0, scale: 0.3, autoAlpha: 0 });

          tl.current = gsap
            .timeline({ paused: true, defaults: { duration: reduce ? 0.01 : 0.45 } })
            .to("[data-radial-backdrop]", { autoAlpha: 1, duration: reduce ? 0.01 : 0.25 }, 0)
            .to("[data-radial-icon]", { rotate: 45, ease: "back.out(2)" }, 0)
            .to(
              items,
              {
                x: (i) => Math.cos((ANGLES[i] * Math.PI) / 180) * radius,
                y: (i) => -Math.sin((ANGLES[i] * Math.PI) / 180) * radius,
                scale: 1,
                autoAlpha: 1,
                ease: "back.out(1.7)",
                stagger: reduce ? 0 : 0.07,
              },
              0,
            );
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (open) tl.current?.timeScale(1).play();
    else tl.current?.timeScale(1.6).reverse();
  }, [open]);

  // Close on Escape or click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={root}>
      <div
        data-radial-backdrop
        aria-hidden
        className="invisible fixed inset-0 z-40 bg-navy-900/40 opacity-0 backdrop-blur-[2px]"
        onClick={() => setOpen(false)}
      />

      <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
        {/* Radial options: positioned on the centre of the "+" circle, then flung out by GSAP */}
        <ul id="consultation-menu" aria-label="Consultation topics" className="absolute top-1/2 right-7 sm:right-8">
          {consultationOptions.map((option) => (
            <li
              key={option.href}
              data-radial-item
              className="invisible absolute size-0 opacity-0"
            >
              <Link
                href={option.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="-mt-9 -ml-9 flex size-[72px] flex-col items-center justify-center gap-1 rounded-full bg-white text-[11px] font-semibold text-navy-900 shadow-xl shadow-black/25 ring-1 ring-navy-900/10 transition-colors hover:bg-amber-300 focus-visible:outline-3 focus-visible:outline-amber-400 sm:size-20 sm:-mt-10 sm:-ml-10 sm:text-xs"
              >
                <OptionIcon icon={option.icon} />
                {option.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="consultation-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative inline-flex flex-row-reverse items-center gap-2 rounded-full bg-amber-400 py-2 pr-2 pl-5 text-sm font-semibold text-navy-900 shadow-xl shadow-black/25 ring-1 ring-black/5 transition-colors hover:bg-amber-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white sm:pl-6 sm:text-base"
        >
          <span className="grid size-10 place-items-center rounded-full bg-navy-900 text-amber-400 sm:size-12">
            <svg data-radial-icon viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
              <path strokeLinecap="round" d="M12 5v14M5 12h14" />
            </svg>
          </span>
          Book a Consultation
        </button>
      </div>
    </div>
  );
}

function OptionIcon({ icon }: { icon: ConsultationOption["icon"] }) {
  const common = { viewBox: "0 0 24 24", className: "size-6", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true } as const;
  switch (icon) {
    case "curriculum":
      return (
        <svg {...common}>
          <path strokeLinejoin="round" d="M3 8l9-4 9 4-9 4-9-4z" />
          <path strokeLinecap="round" d="M7 10v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5M21 8v6" />
        </svg>
      );
    case "edtech":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path strokeLinecap="round" d="M8 20h8M12 16v4" />
        </svg>
      );
    case "books":
      return (
        <svg {...common}>
          <path strokeLinejoin="round" d="M4 5.5A1.5 1.5 0 015.5 4H11v16H5.5A1.5 1.5 0 014 18.5v-13zM13 4h5.5A1.5 1.5 0 0120 5.5v13a1.5 1.5 0 01-1.5 1.5H13V4z" />
        </svg>
      );
  }
}
