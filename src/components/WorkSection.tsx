"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "@/lib/data";

const featuredSlugs = [
  "farmora",
  "landlord-ledger",
  "flutter-invoice-app",
  "hempon-group-website",
  "kanyi-j-advocates-website",
  "config-driven-logistics-website-starter-kit",
  "fintrack-ai",
  "google-apps-script-automation",
  "church-website-django",
  "building-devpilot-personal-productivity-app",
  "civicforge",
  "personal-portfolio",
];

const featured = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));

export default function WorkSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="work" className="container py-24 md:py-36">
      <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Selected work · {String(featured.length).padStart(2, "0")} projects</p>
          <h2 className="display mt-3 max-w-3xl text-5xl font-semibold leading-[.92] md:text-7xl">Real products.<br /><span className="text-white/28">Real systems.</span></h2>
        </div>
        <Link href="/projects" className="ui-btn-text inline-flex items-center gap-2 text-sm text-white/50">Open the full archive <span>↗</span></Link>
      </div>

      <div className="selected-work-grid mt-10 md:mt-14">
        {featured.map((project, index) => {
          const featuredCard = index === 0 || index === 3;
          return (
            <motion.article
              key={project.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.045 }}
              className={featuredCard ? "selected-work-featured" : ""}
            >
              <Link href={`/projects/${project.slug}`} className="selected-work-card group">
                <div className="selected-work-media">
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} — project preview`}
                    fill
                    sizes={featuredCard ? "(max-width: 768px) 100vw, 90vw" : "(max-width: 768px) 100vw, 45vw"}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/5" />
                  <span className="selected-work-classification">{project.classification ?? "Selected project"}</span>
                  <div className="selected-work-copy">
                    <div className="min-w-0">
                      <p className="mono truncate text-[8px] uppercase tracking-[.18em] text-white/48 sm:text-[9px]">{project.tags.slice(0, 3).join(" · ")}</p>
                      <h3 className="mt-2 line-clamp-2 text-lg font-medium leading-tight sm:text-2xl md:text-3xl">{project.title}</h3>
                      <p className="mt-2 hidden max-w-2xl text-sm leading-6 text-white/55 md:block">{project.description}</p>
                    </div>
                    <span aria-hidden="true" className="selected-work-arrow">↗</span>
                  </div>
                </div>
              </Link>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mono text-[9px] uppercase tracking-[.22em] text-white/25">Portfolio archive</p>
          <p className="mt-2 text-sm text-white/45">{projects.length} documented projects, concepts and case studies.</p>
        </div>
        <Link href="/projects" className="ui-btn-secondary inline-flex w-fit items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-sm text-white/70">Explore every project <span>↗</span></Link>
      </div>
    </section>
  );
}
