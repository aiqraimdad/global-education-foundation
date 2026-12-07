"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { IMAGE_SLIDE_DURATION, type HeroSlide } from "@/lib/site";

type Props = { slides: HeroSlide[] };

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function HeroCarousel({ slides }: Props) {
  const [index, setIndex] = useState(0);
  // null = user hasn't chosen; fall back to their reduced-motion preference.
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const paused = userPaused ?? prefersReducedMotion;
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  // Play the active video, pause & rewind the rest.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index && !paused) {
        video.play().catch(() => {
          /* autoplay blocked — the poster/first frame stays visible */
        });
      } else {
        video.pause();
        if (i !== index) video.currentTime = 0;
      }
    });
  }, [index, paused]);

  // Image slides advance on a timer; video slides advance on `ended`.
  useEffect(() => {
    if (paused || slides[index]?.type !== "image") return;
    const id = window.setTimeout(next, IMAGE_SLIDE_DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, slides, next]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative h-[100dvh] min-h-[520px] w-full overflow-hidden bg-ink"
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            {slide.type === "video" ? (
              <video
                ref={(el) => {
                  videoRefs.current[i] = el;
                }}
                className="absolute inset-0 size-full object-cover"
                src={slide.src}
                poster={slide.poster}
                muted
                playsInline
                preload={i === 0 ? "auto" : "metadata"}
                onEnded={next}
                onError={() => active && window.setTimeout(next, IMAGE_SLIDE_DURATION)}
                aria-hidden
              />
            ) : (
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                preload={i === 1}
                className={`object-cover transition-transform duration-[7000ms] ease-out ${
                  active && !paused ? "scale-105" : "scale-100"
                }`}
              />
            )}

            {/* Legibility overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-lavender-deep/10" />

            <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-44 sm:px-6 sm:pb-36 lg:px-8 lg:pb-40">
              <div
                className={`max-w-2xl transition-all delay-300 duration-700 ${
                  active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                <h1 data-hero-title className="font-display text-4xl leading-tight font-semibold text-white sm:text-5xl lg:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-4 text-lg text-white/85 sm:text-xl">{slide.subtitle}</p>
                {slide.cta && (
                  <Link
                    href={slide.cta.href}
                    tabIndex={active ? 0 : -1}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-peach-mid px-6 py-3 font-semibold text-ink transition hover:bg-peach-deep"
                  >
                    {slide.cta.label}
                    <span aria-hidden>→</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-24 z-20 mx-auto sm:bottom-8 flex max-w-7xl items-center justify-start gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center" role="tablist" aria-label="Choose slide">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}: ${slide.title}`}
              onClick={() => setIndex(i)}
              className="group grid h-11 min-w-11 place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-10 bg-peach-mid" : "w-5 bg-white/50 group-hover:bg-white/80"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <CarouselButton label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setUserPaused(!paused)}>
            {paused ? <path d="M8 5v14l11-7z" fill="currentColor" /> : <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" />}
          </CarouselButton>
          <CarouselButton label="Previous slide" onClick={prev}>
            <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
          </CarouselButton>
          <CarouselButton label="Next slide" onClick={next}>
            <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
          </CarouselButton>
        </div>
      </div>
    </section>
  );
}

function CarouselButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full border border-white/30 text-white backdrop-blur transition hover:bg-white/15"
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
        {children}
      </svg>
    </button>
  );
}
