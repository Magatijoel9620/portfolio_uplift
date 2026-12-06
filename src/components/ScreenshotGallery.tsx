"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { getImageDimensions } from "@/lib/image-dimensions";

type GalleryLayout = "masonry" | "carousel" | "grid";

export default function ScreenshotGallery({
  title,
  screenshots,
  layout = "masonry",
}: {
  title: string;
  screenshots: string[];
  layout?: GalleryLayout;
}) {
  const [active, setActive] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setActive(null), []);
  const previous = useCallback(
    () => setActive((current) => current === null ? null : (current - 1 + screenshots.length) % screenshots.length),
    [screenshots.length],
  );
  const next = useCallback(
    () => setActive((current) => current === null ? null : (current + 1) % screenshots.length),
    [screenshots.length],
  );

  const scrollCarousel = (direction: -1 | 1) => {
    const container = carouselRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.78, 260) * direction;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.scrollBy({ left: distance, behavior: reducedMotion ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (active === null) return;

    const previousOverflow = document.body.style.overflow;
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>("[data-screenshot-dialog]");
        const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [active, close, next, previous]);

  if (screenshots.length === 0) return null;

  const galleryClass = layout === "carousel"
    ? "mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
    : layout === "grid"
      ? "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      : "mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3";

  return (
    <>
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-xs text-white/35">{screenshots.length} visual references</p>
        {layout === "carousel" && (
          <div className="flex gap-2">
            <button type="button" onClick={() => scrollCarousel(-1)} className="ui-btn-icon grid size-10 place-items-center rounded-full border border-white/15 text-xl text-white/70 transition hover:bg-white hover:text-black" aria-label="Scroll gallery backward">‹</button>
            <button type="button" onClick={() => scrollCarousel(1)} className="ui-btn-icon grid size-10 place-items-center rounded-full border border-white/15 text-xl text-white/70 transition hover:bg-white hover:text-black" aria-label="Scroll gallery forward">›</button>
          </div>
        )}
      </div>

      <div
        ref={carouselRef}
        className={galleryClass}
        role={layout === "carousel" ? "region" : "group"}
        aria-roledescription={layout === "carousel" ? "carousel" : undefined}
        aria-label={`${title} screenshots`}
      >
        {screenshots.map((src, index) => {
          const dimensions = getImageDimensions(src);
          const isPortrait = dimensions.height > dimensions.width;
          const widthClass = layout === "carousel"
            ? `shrink-0 snap-start ${isPortrait ? "w-[min(48vw,12rem)]" : "w-[82vw] sm:w-[58vw] lg:w-[42vw]"}`
            : "";
          return (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActive(index);
              }}
              className={`group relative mb-4 block ${layout === "carousel" ? "" : "w-full"} overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#101213] text-left outline-none transition hover:-translate-y-1 hover:border-white/20 focus-visible:ring-2 focus-visible:ring-[#d7ff65]/70 ${layout === "masonry" ? "break-inside-avoid" : ""} ${widthClass}`}
              aria-label={`Open ${title} screenshot ${index + 1} of ${screenshots.length}`}
            >
              <div
                className="relative w-full overflow-hidden bg-[#090b0c]"
                style={{ aspectRatio: `${dimensions.width} / ${dimensions.height}` }}
              >
                <Image
                  src={src}
                  alt={`${title} interface reference`}
                  fill
                  sizes={layout === "carousel" ? (isPortrait ? "192px" : "(max-width: 640px) 82vw, 42vw") : "(max-width: 640px) 92vw, 30vw"}
                  className={`object-contain transition duration-700 ${layout === "carousel" ? "" : "group-hover:scale-[1.015]"}`}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-black/15 to-transparent p-4 pt-14 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-xs text-white/85">View full image</span>
                  <span aria-hidden="true" className="text-lg text-white/70">↗</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {active !== null && (
        <div
          data-screenshot-dialog
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="screenshot-gallery-title"
          onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}
        >
          <div className="relative flex h-full w-full max-w-7xl flex-col justify-center">
            <div className="mb-3 flex items-center justify-between px-1 sm:mb-4 sm:px-2">
              <div>
                <p className="eyebrow">Visual gallery</p>
                <p id="screenshot-gallery-title" className="mt-1 text-sm text-white/70">{title}</p>
              </div>
              <button ref={closeButtonRef} type="button" onClick={close} className="ui-btn-icon grid size-11 place-items-center rounded-full border border-white/15 bg-white/[.06] text-xl text-white/75" aria-label="Close screenshot gallery">×</button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#080909]">
              <Image src={screenshots[active]} alt={`${title} interface reference`} fill sizes="100vw" className="object-contain" priority />
              <button type="button" onClick={previous} className="ui-btn-icon absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/45 text-2xl text-white/80 backdrop-blur-md sm:left-5 sm:size-14" aria-label="Previous screenshot">‹</button>
              <button type="button" onClick={next} className="ui-btn-icon absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/45 text-2xl text-white/80 backdrop-blur-md sm:right-5 sm:size-14" aria-label="Next screenshot">›</button>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 pt-16">
                <p className="text-xs text-white/60">Use the arrow keys to browse · Escape to close</p>
              </div>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Choose screenshot">
              {screenshots.map((src, index) => (
                <button key={`thumb-${src}-${index}`} type="button" onClick={() => setActive(index)} aria-current={index === active ? "true" : undefined} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition focus-visible:outline-offset-2 sm:h-16 sm:w-24 ${index === active ? "border-[#d7ff65]/80" : "border-white/10 opacity-65 hover:opacity-100"}`} aria-label={`Show image ${index + 1}`}>
                  <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
