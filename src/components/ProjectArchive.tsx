"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";
import { getImageDimensions } from "@/lib/image-dimensions";

const filters = [
  { label: "All work", value: "All" },
  { label: "Products", value: "Product" },
  { label: "Client work", value: "Client work" },
  { label: "Automation", value: "Automation" },
  { label: "Starters", value: "Starter" },
  { label: "Concepts", value: "Concept" },
  { label: "Websites", value: "Website" },
];


gsap.registerPlugin(ScrollTrigger);

export default function ProjectArchive() {
  const archiveRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const categoryMatch = activeFilter === "All"
        || project.archiveCategory === activeFilter
        || (activeFilter === "Website" && project.archiveCategory === "Company");
      if (!categoryMatch) return false;
      if (!normalizedQuery) return true;
      const searchable = [
        project.title,
        project.description,
        project.longDescription,
        project.classification,
        ...project.tags,
      ].join(" ").toLowerCase();
      return searchable.includes(normalizedQuery);
    });
  }, [activeFilter, query]);

  useLayoutEffect(() => {
    const archive = archiveRef.current;
    if (!archive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-masonry-item", archive);
      if (!cards.length) return;
      gsap.fromTo(cards, { autoAlpha: 0, y: 28 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        stagger: 0.055,
        ease: "power3.out",
        clearProps: "opacity,visibility,transform",
        scrollTrigger: { trigger: archive, start: "top 86%", once: true },
      });
    }, archive);
    return () => context.revert();
  }, [visibleProjects]);

  return (
    <>
      <div className="archive-controls">
        <div className="archive-filter-list" role="group" aria-label="Filter projects by type">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              aria-pressed={activeFilter === filter.value}
              className={`archive-filter ${activeFilter === filter.value ? "is-active" : ""}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <label className="archive-search">
          <span className="sr-only">Search projects</span>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" />
            <path d="m13.2 13.2 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, tools, industries…"
          />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
        </label>
      </div>

      <div className="archive-results-line" aria-live="polite">
        <span>{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</span>
        <span>{activeFilter === "All" ? "Across the portfolio" : filters.find((filter) => filter.value === activeFilter)?.label}</span>
      </div>

      {visibleProjects.length > 0 ? (
        <div ref={archiveRef} className="project-masonry">
          {visibleProjects.map((project) => {
            const dimensions = getImageDimensions(project.imageUrl);
            return (
            <article key={project.slug} className="project-masonry-item">
              <Link href={`/projects/${project.slug}`} className="archive-project-card group">
                <div className="archive-project-media" style={{ aspectRatio: `${dimensions.width} / ${dimensions.height}` }}>
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="archive-project-category">{project.classification ?? "Portfolio project"}</span>
                  <span aria-hidden="true" className="archive-project-open">↗</span>
                </div>
                <div className="px-1 pb-2 pt-4">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-lg font-medium leading-snug tracking-tight sm:text-xl">{project.title}</h2>
                  </div>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/45">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="archive-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] uppercase tracking-[.13em] text-white/35">
                    <span>{project.archiveCategory ?? "Project"}</span>
                    <span className="text-white/60 transition-colors group-hover:text-[#d7ff65]">View case study ↗</span>
                  </div>
                </div>
              </Link>
            </article>
            );
          })}
        </div>
      ) : (
        <div className="archive-empty">
          <span className="mono text-[10px] uppercase tracking-[.2em] text-[#d7ff65]/65">No matches</span>
          <h2 className="mt-3 text-2xl font-medium">Nothing in this view yet.</h2>
          <p className="mt-2 text-sm text-white/45">Try another category or a broader search term.</p>
          <button type="button" onClick={() => { setActiveFilter("All"); setQuery(""); }} className="ui-btn-secondary mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/75">Reset filters</button>
        </div>
      )}
    </>
  );
}
