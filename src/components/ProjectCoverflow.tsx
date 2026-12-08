"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { projects } from "@/lib/data";

const featuredSlugs = [
  "farmora",
  "landlord-ledger",
  "flutter-invoice-app",
  "hempon-group-website",
  "kanyi-j-advocates-website",
  "building-devpilot-personal-productivity-app",
];

const featuredProjects = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));

export default function ProjectCoverflow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const didDragRef = useRef(false);
  const reduceMotion = useReducedMotion();
  const activeProject = featuredProjects[activeIndex];

  const syncActiveCard = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".project-coverflow-card"));
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - trackCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex((current) => current === closestIndex ? current : closestIndex);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", syncActiveCard, { passive: true });
    syncActiveCard();
    return () => track.removeEventListener("scroll", syncActiveCard);
  }, [syncActiveCard]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.querySelectorAll<HTMLElement>(".project-coverflow-card")[index];
    if (!track || !card) return;

    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const move = (direction: -1 | 1) => {
    goTo((activeIndex + direction + featuredProjects.length) % featuredProjects.length);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = track.scrollLeft;
    track.classList.add("is-dragging");
    track.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !isDraggingRef.current) return;
    const delta = event.clientX - dragStartXRef.current;
    if (Math.abs(delta) > 5) didDragRef.current = true;
    track.scrollLeft = dragStartScrollRef.current - delta;
  };

  const endPointerDrag = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !isDraggingRef.current) return;
    isDraggingRef.current = false;
    track.classList.remove("is-dragging");
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
  };

  if (!activeProject) return null;

  return (
    <section className="project-coverflow" aria-label="Featured projects">
      <div className="project-coverflow-heading">
        <div>
          <p className="eyebrow">A closer look</p>
          <h2 className="display mt-3 text-3xl font-semibold sm:text-4xl">Selected work, in motion.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/45">A rotating view of six public products and client projects. Select a cover to open its case study.</p>
        </div>
        <div className="project-coverflow-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous featured project" className="ui-btn-icon">‹</button>
          <span aria-live="polite" className="mono text-[10px] tracking-[.16em] text-white/45">{String(activeIndex + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next featured project" className="ui-btn-icon">›</button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="project-coverflow-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPointerDrag}
        onPointerCancel={endPointerDrag}
        onClickCapture={(event) => {
          if (!didDragRef.current) return;
          event.preventDefault();
          event.stopPropagation();
          didDragRef.current = false;
        }}
      >
        {featuredProjects.map((project, index) => {
          const offset = index - activeIndex;
          const distance = Math.abs(offset);

          return (
            <article
              key={project.slug}
              className={`project-coverflow-card ${offset === 0 ? "is-active" : ""}`}
              style={{
                transform: `translateX(${offset * -32}%) rotateY(${offset * -24}deg) scale(${offset === 0 ? 1 : Math.max(0.7, 0.88 - distance * 0.055)})`,
                zIndex: 10 - distance,
                opacity: distance > 1 ? 0.24 : offset === 0 ? 1 : 0.66,
                pointerEvents: distance > 1 ? "none" : "auto",
              }}
            >
              <Link href={`/projects/${project.slug}`} aria-label={`Open ${project.title} case study`} draggable={false}>
                <Image src={project.imageUrl} alt={`${project.title} preview`} fill sizes="(max-width: 768px) 86vw, 62vw" className="object-contain" draggable={false} />
                <span className="project-coverflow-overlay"><span>{project.classification ?? "Selected project"}</span><strong>{project.title}</strong><span>Open case study ↗</span></span>
              </Link>
            </article>
          );
        })}
      </div>

      <div className="project-coverflow-caption">
        <div aria-live="polite">
          <p className="mono text-[9px] uppercase tracking-[.16em] text-white/35">{activeProject.classification ?? "Selected project"}</p>
          <p className="mt-1 text-sm text-white/70">{activeProject.title}</p>
        </div>
        <div className="project-coverflow-dots" aria-label="Choose featured project">
          {featuredProjects.map((project, index) => (
            <button key={project.slug} type="button" onClick={() => goTo(index)} aria-label={`Show ${project.title}`} aria-current={index === activeIndex ? "true" : undefined} className={index === activeIndex ? "is-active" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
