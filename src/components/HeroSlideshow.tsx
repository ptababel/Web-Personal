import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { type TouchEvent, useCallback, useEffect, useRef, useState } from 'react';
import { HERO_PILLARS, HERO_SLIDES, PROFILE_DATA } from '../data/profile';
import {
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSwipeDirection,
} from '../utils/portfolioLogic';

const AUTOPLAY_INTERVAL_MS = 5000;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => getNextSlideIndex(prev, totalSlides));
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => getPrevSlideIndex(prev, totalSlides));
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isPaused || totalSlides <= 1) {
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, totalSlides));
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    setIsPaused(false);

    if (startX === null || endX === null) {
      return;
    }

    const direction = resolveSwipeDirection(startX, endX);
    if (direction === 'next') {
      goToNext();
    } else if (direction === 'prev') {
      goToPrev();
    }
  };

  const currentSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  return (
    <section
      id="home"
      aria-label="Featured highlights slideshow"
      data-testid="hero-slideshow"
      data-active-slide={activeIndex}
      data-paused={isPaused ? 'true' : 'false'}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#0F172A] text-white"
    >
      {/* Background Slide Media Layers (pre-mounted to prevent flickering) */}
      <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[680px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const hasError = Boolean(imageErrors[slide.id]);

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-700 ease-out will-change-[opacity,transform] ${
                isActive
                  ? 'opacity-100 scale-100 z-0'
                  : 'opacity-0 scale-[1.02] pointer-events-none z-0'
              }`}
            >
              {!hasError ? (
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  referrerPolicy="no-referrer"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  onError={() =>
                    setImageErrors((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className={`h-full w-full object-cover ${slide.imagePosition ?? 'object-center'}`}
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#0F172A] via-[#1B2538] to-[#111317]" />
              )}

              {/* Contrast Scrims */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E14]/95 via-[#0F172A]/78 to-[#0B0E14]/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/85 via-transparent to-[#0B0E14]/25" />
            </div>
          );
        })}

        {/* Foreground Slide Content */}
        <div className="relative z-10 mx-auto flex min-h-[580px] sm:min-h-[640px] lg:min-h-[680px] max-w-[1200px] flex-col justify-between px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          {/* Top metadata row */}
          <div className="flex items-center justify-between gap-4 text-sm text-slate-300">
            <p className="font-medium tracking-wide text-slate-200">
              {PROFILE_DATA.shortName} <span className="mx-2 text-slate-500">·</span>{' '}
              <span className="text-slate-300">Known as {PROFILE_DATA.nickname}</span>
            </p>
            <p className="font-mono tabular-nums text-slate-300 whitespace-nowrap shrink-0">
              {currentSlide.indexLabel}
            </p>
          </div>

          {/* Center-bottom slide headline, description, and CTAs */}
          <div className="my-auto py-8 sm:py-10">
            <div key={currentSlide.id} className="max-w-3xl transition-opacity duration-500">
              <p className="mb-3 text-sm sm:text-base font-semibold tracking-wide text-[#60A5FA]">
                {currentSlide.kicker}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)', lineHeight: 1.07 }}
              >
                {currentSlide.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-200">
                {currentSlide.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={currentSlide.primaryCtaHref}
                  {...(currentSlide.primaryCtaHref.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
                >
                  <span>{currentSlide.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={currentSlide.secondaryCtaHref}
                  {...(currentSlide.secondaryCtaHref.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{currentSlide.secondaryCtaLabel}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Controls: Navigation dots + Previous / Next buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2.5" role="group" aria-label="Slide selector">
              {HERO_SLIDES.map((slide, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to slide ${index + 1}: ${slide.headline}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`group flex h-9 items-center justify-center rounded-md px-1.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]`}
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isSelected
                          ? 'w-8 bg-[#2563EB]'
                          : 'w-2.5 bg-white/40 group-hover:bg-white/75'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Core Pillars Strip directly below Hero Split */}
      <div className="border-t border-white/10 bg-[#111317]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 px-4 sm:px-6 lg:px-8">
          {HERO_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.index}
              className={`py-4 ${
                idx === 0 ? 'sm:pr-6' : idx === 1 ? 'sm:px-6' : 'sm:pl-6'
              }`}
            >
              <p className="font-mono text-sm text-[#60A5FA] tabular-nums">
                {pillar.index}
              </p>
              <p className="mt-1 font-display text-base font-semibold text-white">
                {pillar.title}
              </p>
              <p className="mt-0.5 text-sm text-slate-300">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
