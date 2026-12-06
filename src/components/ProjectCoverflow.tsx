"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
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
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const activeProject = featuredProjects[activeIndex];
  const visibleItems = useMemo(() => featuredProjects.map((project, index) => {
    let offset = index - activeIndex;
    if (offset > featuredProjects.length / 2) offset -= featuredProjects.length;
    if (offset < -featuredProjects.length / 2) offset += featuredProjects.length;
    return { project, offset };
  }), [activeIndex]);

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + featuredProjects.length) % featuredProjects.length);
  };

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduceMotion) return;

    const cards = gsap.utils.toArray<HTMLElement>(".project-coverflow-card", stage);
    cards.forEach((card) => {
      const offset = Number(card.dataset.offset ?? 0);
      const distance = Math.abs(offset);
      gsap.to(card, {
        xPercent: -50 + offset * 68,
        yPercent: -50,
        rotateY: offset * -32,
        scale: offset === 0 ? 1 : Math.max(0.7, 0.88 - distance * 0.055),
        autoAlpha: distance > 1 ? 0.24 : offset === 0 ? 1 : 0.66,
        duration: 0.9,
        ease: "power3.out",
        overwrite: "auto",
      });
    });

    return () => gsap.killTweensOf(cards);
  }, [activeIndex, reduceMotion]);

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

      <div ref={stageRef} className={`project-coverflow-stage ${reduceMotion ? "is-reduced" : ""}`}>
        {visibleItems.map(({ project, offset }) => {
          if (Math.abs(offset) > 2) return null;
          const isActive = offset === 0;
          return (
            <div
              key={project.slug}
              data-offset={offset}
              aria-hidden={!isActive}
              className={`project-coverflow-card ${isActive ? "is-active" : ""}`}
              style={reduceMotion ? { display: isActive ? "block" : "none" } : { zIndex: 10 - Math.abs(offset), pointerEvents: Math.abs(offset) > 1 ? "none" : "auto" }}
            >
              <Link href={`/projects/${project.slug}`} tabIndex={isActive ? 0 : -1} aria-label={`Open ${project.title} case study`}>
                <Image src={project.imageUrl} alt={`${project.title} preview`} fill sizes="(max-width: 768px) 88vw, 60vw" className="object-cover" />
                <span className="project-coverflow-overlay"><span>{project.classification ?? "Selected project"}</span><strong>{project.title}</strong><span>Open case study ↗</span></span>
              </Link>
            </div>
          );
        })}
      </div>

      <div className="project-coverflow-caption">
        <div>
          <p className="mono text-[9px] uppercase tracking-[.16em] text-white/35">{activeProject.classification ?? "Selected project"}</p>
          <p className="mt-1 text-sm text-white/70">{activeProject.title}</p>
        </div>
        <div className="project-coverflow-dots" aria-label="Choose featured project">
          {featuredProjects.map((project, index) => (
            <button key={project.slug} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show ${project.title}`} aria-current={index === activeIndex ? "true" : undefined} className={index === activeIndex ? "is-active" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
