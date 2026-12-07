import Link from "next/link";
import { navItems, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-16 pb-28 sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold text-white">{siteConfig.name}</p>
          <p className="mt-3 max-w-sm">{siteConfig.description}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-3 sm:grid-cols-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-amber-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm sm:px-6 lg:px-8">
          © {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
