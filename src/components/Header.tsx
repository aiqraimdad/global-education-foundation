"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/lib/site";
import { SECTION_CHANGE_EVENT, type SectionChangeDetail } from "@/lib/sections";

export function Header() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Follow the active full-screen panel on the homepage.
  useEffect(() => {
    const onChange = (e: Event) => setActiveId((e as CustomEvent<SectionChangeDetail>).detail.id);
    window.addEventListener(SECTION_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(SECTION_CHANGE_EVENT, onChange);
  }, []);

  // Lock body scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onHomeHero = pathname === "/" && (activeId === null || activeId === "home");
  const transparent = onHomeHero && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        transparent ? "bg-gradient-to-b from-ink/50 to-transparent text-white" : "bg-cream/85 text-ink shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href="/#home" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-full bg-peach-mid font-display text-lg font-bold text-ink">
            G
          </span>
          <span className="font-display text-lg leading-tight font-semibold sm:text-xl">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = activeId !== null && item.href === `/#${activeId}`;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "true" : undefined}
                    className={`rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap transition 2xl:px-3 ${
                      active
                        ? transparent
                          ? "bg-white/20"
                          : "bg-lavender-mid"
                        : transparent
                          ? "opacity-90 hover:bg-white/15 hover:opacity-100"
                          : "hover:bg-lavender"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className={`grid size-11 place-items-center rounded-full xl:hidden ${transparent ? "hover:bg-white/15" : "hover:bg-lavender"}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            {open ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`overflow-hidden bg-cream transition-[max-height] duration-300 xl:hidden ${
          open ? "max-h-[calc(100dvh-4rem)]" : "max-h-0"
        }`}
      >
        <ul className="space-y-1 px-4 pt-2 pb-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-3 py-3 text-base font-medium hover:bg-lavender ${
                  item.href === `/#${activeId}` ? "bg-lavender-mid" : ""
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
