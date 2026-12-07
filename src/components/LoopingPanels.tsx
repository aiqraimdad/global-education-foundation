"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { LoopPanel } from "@/lib/site";

gsap.registerPlugin(useGSAP);

/**
 * Seamless, infinitely looping horizontal timeline (adapted from GSAP's `horizontalLoop` helper).
 * Each item animates left; once fully off-screen it jumps to the end of the row and continues.
 */
function horizontalLoop(items: HTMLElement[], speed = 1) {
  const pixelsPerSecond = speed * 100;
  const startX = items[0].offsetLeft;
  const widths: number[] = [];
  const xPercents: number[] = [];
  const snap = gsap.utils.snap(1);

  const tl = gsap.timeline({
    repeat: -1,
    defaults: { ease: "none" },
    onReverseComplete: () => {
      tl.totalTime(tl.rawTime() + tl.duration() * 100);
    },
  });

  gsap.set(items, {
    xPercent: (i: number, el: HTMLElement) => {
      const w = (widths[i] = parseFloat(String(gsap.getProperty(el, "width", "px"))));
      xPercents[i] = snap(
        (parseFloat(String(gsap.getProperty(el, "x", "px"))) / w) * 100 + Number(gsap.getProperty(el, "xPercent")),
      );
      return xPercents[i];
    },
  });
  gsap.set(items, { x: 0 });

  const last = items.length - 1;
  const totalWidth =
    items[last].offsetLeft + (xPercents[last] / 100) * widths[last] - startX + items[last].offsetWidth;

  items.forEach((item, i) => {
    const curX = (xPercents[i] / 100) * widths[i];
    const distanceToStart = item.offsetLeft + curX - startX;
    const distanceToLoop = distanceToStart + widths[i];

    tl.to(item, { xPercent: snap(((curX - distanceToLoop) / widths[i]) * 100), duration: distanceToLoop / pixelsPerSecond }, 0).fromTo(
      item,
      { xPercent: snap(((curX - distanceToLoop + totalWidth) / widths[i]) * 100) },
      {
        xPercent: xPercents[i],
        duration: (totalWidth - distanceToLoop) / pixelsPerSecond,
        immediateRender: false,
      },
      distanceToLoop / pixelsPerSecond,
    );
  });

  tl.progress(1, true).progress(0, true); // pre-render for performance
  return tl;
}

type Props = { panels: LoopPanel[]; title?: string };

export function LoopingPanels({ panels, title = "Explore the Foundation" }: Props) {
  const root = useRef<HTMLElement>(null);
  // Duplicate the list so the row is always wider than the viewport.
  const items = [...panels, ...panels];

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-loop-item]");
      let loop: gsap.core.Timeline | null = null;

      const build = () => {
        loop?.revert();
        loop = horizontalLoop(els, 0.6);
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) loop.pause();
      };
      build();

      // Ease to a stop on hover/focus, ease back on leave.
      const slow = () => loop && gsap.to(loop, { timeScale: 0, duration: 0.6, overwrite: true });
      const resume = () =>
        loop &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        gsap.to(loop, { timeScale: 1, duration: 0.6, overwrite: true });

      const track = root.current?.querySelector<HTMLElement>("[data-loop-track]");
      track?.addEventListener("pointerenter", slow);
      track?.addEventListener("pointerleave", resume);
      track?.addEventListener("focusin", slow);
      track?.addEventListener("focusout", resume);

      let resizeTimer: number | undefined;
      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(build, 200);
      };
      window.addEventListener("resize", onResize);

      return () => {
        loop?.revert();
        window.clearTimeout(resizeTimer);
        window.removeEventListener("resize", onResize);
        track?.removeEventListener("pointerenter", slow);
        track?.removeEventListener("pointerleave", resume);
        track?.removeEventListener("focusin", slow);
        track?.removeEventListener("focusout", resume);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={title} className="overflow-hidden bg-navy-900 py-14 sm:py-20">
      <h2 className="mx-auto max-w-7xl px-4 font-display text-2xl font-semibold text-white sm:px-6 sm:text-3xl lg:px-8">
        {title}
      </h2>
      <div data-loop-track className="mt-8 flex w-max">
        {items.map((panel, i) => {
          const duplicate = i >= panels.length;
          return (
            <div key={`${panel.title}-${i}`} data-loop-item aria-hidden={duplicate} className="shrink-0 pr-4 sm:pr-6">
              <Link
                href={panel.href}
                tabIndex={duplicate ? -1 : 0}
                className="group relative block h-72 w-64 overflow-hidden rounded-2xl sm:h-96 sm:w-80"
              >
                <Image
                  src={panel.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 320px, 256px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">{panel.tag}</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-white">{panel.title}</p>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
