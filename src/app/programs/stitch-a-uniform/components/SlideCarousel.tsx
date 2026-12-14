"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import type { CampaignSlide } from "@/data/stitchAUniform";

interface SlideCarouselProps {
  slides: CampaignSlide[];
  label: string;
}

const SWIPE_VELOCITY = 500;
const SWIPE_DISTANCE_RATIO = 0.18;

const arrowButton =
  "flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-dark-text/10 bg-white text-dark-text shadow-[0_8px_24px_-12px_rgba(31,45,47,0.35)] transition-all duration-200 hover:border-primary/40 hover:text-primary-dark active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-dark-text/10 disabled:hover:text-dark-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:h-12 md:w-12";

export default function SlideCarousel({ slides, label }: SlideCarouselProps) {
  const count = slides.length;
  const reduceMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  // Slides are only mounted once they're within one step of the active slide,
  // since off-screen images inside an overflow-hidden track never lazy-load.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0, 1]));
  const x = useMotionValue(0);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controls = animate(
      x,
      -index * width,
      reduceMotion
        ? { duration: 0 }
        : { type: "spring", stiffness: 320, damping: 36 },
    );
    return controls.stop;
  }, [index, width, reduceMotion, x]);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(count - 1, next));
      setIndex(clamped);
      setMounted((prev) => {
        const needed = [clamped - 1, clamped, clamped + 1].filter(
          (i) => i >= 0 && i < count && !prev.has(i),
        );
        if (needed.length === 0) return prev;
        const updated = new Set(prev);
        needed.forEach((i) => updated.add(i));
        return updated;
      });
    },
    [count],
  );

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = width * SWIPE_DISTANCE_RATIO;
      if (info.offset.x < -threshold || info.velocity.x < -SWIPE_VELOCITY) {
        if (index < count - 1) return goTo(index + 1);
      } else if (info.offset.x > threshold || info.velocity.x > SWIPE_VELOCITY) {
        if (index > 0) return goTo(index - 1);
      }
      animate(x, -index * width, { type: "spring", stiffness: 320, damping: 36 });
    },
    [width, index, count, goTo, x],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  const isFirst = index === 0;
  const isLast = index === count - 1;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="mx-auto w-full rounded-[1.5rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
    >
      <div className="flex items-center justify-center gap-5 lg:gap-8">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={isFirst}
          aria-label="Previous slide"
          className={`hidden md:flex ${arrowButton}`}
        >
          <CaretLeft className="h-5 w-5" weight="bold" aria-hidden />
        </button>

        <div
          ref={viewportRef}
          className="relative aspect-[5/6] w-full max-w-[min(560px,calc(85vh*0.8333))] overflow-hidden rounded-[1.25rem] bg-[#03164c] shadow-[0_28px_64px_-28px_rgba(3,22,76,0.6)] ring-1 ring-dark-text/5 supports-[height:100dvh]:max-w-[min(560px,calc(85dvh*0.8333))] sm:rounded-[1.5rem]"
        >
          <motion.div
            className="flex h-full cursor-grab active:cursor-grabbing"
            style={{ x, touchAction: "pan-y" }}
            drag={width > 0 ? "x" : false}
            dragConstraints={{ left: -(count - 1) * width, right: 0 }}
            dragElastic={0.12}
            dragMomentum={false}
            onDragEnd={handleDragEnd}
          >
            {slides.map((slide, i) => (
              <div
                key={slide.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={i !== index}
                className="relative h-full w-full shrink-0"
              >
                {mounted.has(i) ? (
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 560px"
                    priority={i === 0}
                    draggable={false}
                    className="pointer-events-none select-none object-contain"
                  />
                ) : null}
              </div>
            ))}
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={isLast}
          aria-label="Next slide"
          className={`hidden md:flex ${arrowButton}`}
        >
          <CaretRight className="h-5 w-5" weight="bold" aria-hidden />
        </button>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {index + 1} of {count}
      </p>

      <div className="mt-5 flex flex-col items-center gap-3 sm:mt-6">
        <div className="flex items-center justify-center" role="group" aria-label="Choose slide">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className="group flex h-11 w-10 min-[360px]:w-11 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-6 bg-gradient-to-r from-teal to-primary"
                    : "w-2.5 bg-dark-text/20 group-hover:bg-dark-text/40"
                }`}
                aria-hidden
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={isFirst}
            aria-label="Previous slide"
            className={arrowButton}
          >
            <CaretLeft className="h-5 w-5" weight="bold" aria-hidden />
          </button>
          <span
            className="min-w-[3.5rem] text-center font-section text-sm font-semibold tabular-nums text-dark-text/70"
            aria-hidden
          >
            {index + 1} / {count}
          </span>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={isLast}
            aria-label="Next slide"
            className={arrowButton}
          >
            <CaretRight className="h-5 w-5" weight="bold" aria-hidden />
          </button>
        </div>

        <span
          className="hidden font-section text-sm font-semibold tabular-nums text-dark-text/60 md:block"
          aria-hidden
        >
          {index + 1} / {count}
        </span>
      </div>
    </div>
  );
}
