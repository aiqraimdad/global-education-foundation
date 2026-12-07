"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { useGSAP } from "@gsap/react";
import { SECTION_CHANGE_EVENT, type SectionChangeDetail } from "@/lib/sections";

gsap.registerPlugin(useGSAP, Observer);

export type Panel = {
  id: string;
  label: string;
  /** Tailwind background class for the panel. */
  bg: string;
  content: React.ReactNode;
  /** Full-bleed panels (e.g. the hero) get no padding wrapper. */
  bleed?: boolean;
};

const DURATION = 1.1;
/** After the user scrolls inside a tall panel, wait this long before a wheel/swipe may change panels. */
const INNER_SCROLL_GRACE = 450;
/** A pause this long between wheel events starts a new gesture. Each gesture may change panel only once. */
const GESTURE_GAP = 250;
/** Overflow smaller than this doesn't count as scrollable (avoids eating a gesture for a few pixels). */
const OVERFLOW_SLOP = 24;

/**
 * Full-screen panels that slide in from below/above and wrap around infinitely
 * (GSAP Observer, after the "infinite looping full-screen sections" pattern).
 * Tall panels scroll internally first; at their edge, the next gesture changes panel.
 */
export function FullPagePanels({ panels }: { panels: Panel[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useGSAP(
    (_, contextSafe) => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-panel]");
      const outers = gsap.utils.toArray<HTMLElement>("[data-panel-outer]");
      const inners = gsap.utils.toArray<HTMLElement>("[data-panel-inner]");
      const scrollers = gsap.utils.toArray<HTMLElement>("[data-panel-scroller]");
      const wrap = gsap.utils.wrap(0, sections.length);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduce ? 0 : DURATION;

      let index = -1;
      let animating = false;
      let lastInnerScroll = 0;
      let lastWheel = 0;
      let gestureUsed = false;

      // The page itself never scrolls; panels do.
      const html = document.documentElement;
      const prevOverflow = html.style.overflow;
      html.style.overflow = "hidden";

      gsap.set(outers, { yPercent: 100 });
      gsap.set(inners, { yPercent: -100 });

      const announce = (i: number) => {
        setCurrent(i);
        const id = sections[i].id;
        history.replaceState(null, "", i === 0 ? location.pathname : `#${id}`);
        window.dispatchEvent(new CustomEvent<SectionChangeDetail>(SECTION_CHANGE_EVENT, { detail: { index: i, id } }));
      };

      const goTo = contextSafe!((next: number, direction: 1 | -1) => {
        next = wrap(next);
        if (next === index) return;
        animating = true;
        const dFactor = direction === -1 ? -1 : 1;
        const scroller = scrollers[next];
        // Coming from above, start at the top; coming from below, start at the bottom.
        scroller.scrollTop = direction === 1 ? 0 : scroller.scrollHeight;

        const tl = gsap.timeline({ defaults: { duration, ease: "power1.inOut" } });
        // Unlock input once the slide itself lands (not after the slower text reveal).
        tl.call(() => void gsap.delayedCall(reduce ? 0 : 0.2, () => (animating = false)), [], duration);

        if (index >= 0) {
          const prev = index;
          gsap.set(sections[prev], { zIndex: 0 });
          tl.to(sections[prev].querySelector("[data-panel-scroller]"), { yPercent: -15 * dFactor }, 0)
            .set(sections[prev], { autoAlpha: 0 })
            .set(sections[prev].querySelector("[data-panel-scroller]"), { yPercent: 0 });
        }

        gsap.set(sections[next], { autoAlpha: 1, zIndex: 1 });
        tl.fromTo(
          [outers[next], inners[next]],
          { yPercent: (i: number) => (i ? -100 * dFactor : 100 * dFactor) },
          { yPercent: 0 },
          0,
        );

        const reveal = sections[next].querySelectorAll("[data-reveal]");
        if (reveal.length && !reduce) {
          tl.fromTo(
            reveal,
            { y: 40 * dFactor, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7, ease: "power2.out", stagger: 0.06 },
            duration * 0.45,
          );
        }

        index = next;
        gestureUsed = true;
        announce(next);
      });

      const canScrollInside = (dir: 1 | -1) => {
        const sc = scrollers[index];
        if (!sc) return false;
        if (sc.scrollHeight - sc.clientHeight < OVERFLOW_SLOP) return false;
        return dir === 1 ? sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2 : sc.scrollTop > 2;
      };

      const tryGo = (dir: 1 | -1) => {
        if (animating || gestureUsed) return;
        if (canScrollInside(dir)) return; // let the panel scroll natively
        if (Date.now() - lastInnerScroll < INNER_SCROLL_GRACE) return;
        goTo(index + dir, dir);
      };

      const onInnerScroll = (e: Event) => {
        const sc = e.currentTarget as HTMLElement;
        if (sc.scrollHeight - sc.clientHeight >= OVERFLOW_SLOP) lastInnerScroll = Date.now();
      };
      scrollers.forEach((sc) => sc.addEventListener("scroll", onInnerScroll, { passive: true }));

      // Track wheel gestures with a native listener: it runs synchronously, before Observer's batched
      // onUp/onDown (Observer's own onWheel fires after them, which is too late to reset the gesture).
      const onWheelRaw = () => {
        const now = Date.now();
        // Only a pause *after* the slide has landed starts a new gesture (event gaps mid-animation don't count).
        if (!animating && now - lastWheel > GESTURE_GAP) gestureUsed = false;
        lastWheel = now;
      };
      window.addEventListener("wheel", onWheelRaw, { passive: true, capture: true });

      const observer = Observer.create({
        target: window,
        type: "wheel,touch",
        wheelSpeed: -1,
        tolerance: 12,
        preventDefault: false,
        onPress: () => {
          gestureUsed = false; // each new touch is a new gesture
        },
        onDown: () => tryGo(-1),
        onUp: () => tryGo(1),
      });

      const onKey = (e: KeyboardEvent) => {
        const t = e.target as HTMLElement;
        if (t.closest("input, textarea, select, [contenteditable]")) return;
        const down = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
        const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
        if (!down && !up) return;
        e.preventDefault();
        const dir = down ? 1 : -1;
        if (canScrollInside(dir)) {
          scrollers[index].scrollBy({ top: dir * scrollers[index].clientHeight * 0.8, behavior: reduce ? "auto" : "smooth" });
        } else if (!animating) {
          goTo(index + dir, dir);
        }
      };
      window.addEventListener("keydown", onKey);

      // In-page links ("/#id" or "#id") jump to their panel instead of scrolling the document.
      const onClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
        if (!a) return;
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        const panel = target?.closest<HTMLElement>("[data-panel]");
        if (!panel) return;
        e.preventDefault();
        const i = sections.indexOf(panel);
        if (i !== index) goTo(i, i > index ? 1 : -1);
        if (target !== panel) {
          // Sub-section anchor (e.g. #manufacturing): scroll inside the panel once it's in.
          gsap.delayedCall(duration * 0.6, () => target!.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
        }
      };
      document.addEventListener("click", onClick, true);

      // Back/forward buttons or a hand-edited URL hash.
      const onHashChange = () => {
        const el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
        const panel = el?.closest<HTMLElement>("[data-panel]") ?? sections[0];
        const i = sections.indexOf(panel);
        if (i !== index) goTo(i, i > index ? 1 : -1);
      };
      window.addEventListener("hashchange", onHashChange);

      // Expose for the dot navigation.
      const onGoto = (e: Event) => {
        const i = (e as CustomEvent<number>).detail;
        if (!animating && i !== index) goTo(i, i > index ? 1 : -1);
      };
      root.current?.addEventListener("gef:goto", onGoto);

      // Initial panel: honour a hash in the URL.
      const fromHash = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      const startPanel = fromHash?.closest<HTMLElement>("[data-panel]");
      const start = startPanel ? sections.indexOf(startPanel) : 0;
      gsap.set(sections, { autoAlpha: 0 });
      gsap.set(sections[start], { autoAlpha: 1, zIndex: 1 });
      gsap.set([outers[start], inners[start]], { yPercent: 0 });
      index = start;
      announce(start);

      return () => {
        observer.kill();
        window.removeEventListener("wheel", onWheelRaw, { capture: true });
        html.style.overflow = prevOverflow;
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("hashchange", onHashChange);
        document.removeEventListener("click", onClick, true);
        root.current?.removeEventListener("gef:goto", onGoto);
        scrollers.forEach((sc) => sc.removeEventListener("scroll", onInnerScroll));
      };
    },
    { scope: root },
  );

  const onDark = current === 0; // hero video panel
  const goto = (i: number) => root.current?.dispatchEvent(new CustomEvent("gef:goto", { detail: i }));

  return (
    <div ref={root}>
      {panels.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          data-panel
          aria-label={p.label}
          className={`fixed inset-0 h-[100dvh] w-full ${i === 0 ? "z-[1]" : "invisible opacity-0"}`}
        >
          <div data-panel-outer className="h-full w-full overflow-hidden">
            <div data-panel-inner className="h-full w-full overflow-hidden">
              <div
                data-panel-scroller
                className={`h-full w-full overflow-x-hidden overflow-y-auto overscroll-contain ${p.bg}`}
              >
                {p.bleed ? (
                  p.content
                ) : (
                  <div className="mx-auto flex min-h-full max-w-7xl flex-col justify-center px-4 pt-24 pb-28 sm:px-6 lg:px-8 lg:pt-28">
                    {p.content}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Section dots */}
      <nav
        aria-label="Sections"
        className="fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col gap-1 md:flex lg:right-6"
      >
        {panels.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => goto(i)}
            aria-label={`Go to ${p.label}`}
            aria-current={i === current ? "true" : undefined}
            className="group relative grid size-7 place-items-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === current
                  ? `size-3 ring-4 ${onDark ? "bg-white ring-white/30" : "bg-ink ring-white/70"}`
                  : `size-2 ${onDark ? "bg-white/50 group-hover:bg-white/80" : "bg-ink/30 group-hover:bg-ink/60"}`
              }`}
            />
            <span className="pointer-events-none absolute right-8 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold whitespace-nowrap text-ink opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {p.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Hint */}
      <p className={`pointer-events-none fixed bottom-6 left-1/2 z-30 hidden -translate-x-1/2 text-xs font-medium tracking-widest uppercase lg:block ${onDark ? "text-white/60" : "text-ink/50"}`}>
        {current + 1} / {panels.length}
      </p>
    </div>
  );
}
