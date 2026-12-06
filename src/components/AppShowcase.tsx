"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { apps } from "@/lib/apps";

export default function AppShowcase() {
  return (
    <section id="apps" className="border-y border-white/10 bg-white/[.015]">
      <div className="container py-24 md:py-32">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Products & applications</p>
            <h2 className="display mt-3 max-w-4xl text-5xl font-semibold leading-[.9] md:text-7xl">
              Built for work that happens beyond the screen.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/45">Explore practical tools, live web experiences and design concepts from the Hempon product portfolio.</p>
          </div>
          <Link href="/apps" className="inline-flex shrink-0 items-center gap-2 text-sm text-white/55 transition hover:text-white">
            Browse all products <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {apps.map((app) => (
            <motion.article
              key={app.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.5 }}
              className="group overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#101213] transition-colors hover:border-white/25"
            >
              <Link href={`/${app.slug}`} className="block">
                <div className="relative aspect-[1.6] overflow-hidden border-b border-white/10">
                  <Image src={app.image} alt={`${app.name} application preview`} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.035]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[9px] uppercase tracking-[.16em] text-white/65 backdrop-blur-md">{app.kicker}</span>
                  <span className="absolute bottom-4 left-5 text-xs text-white/80">View product ↗</span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="mono text-[9px] uppercase tracking-[.18em] text-[#d7ff65]/70">{app.accent}</p>
                      <h3 className="mt-2 text-2xl font-medium text-white">{app.name}</h3>
                    </div>
                    <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[#d7ff65]/80" />
                  </div>
                  <p className="mt-4 text-sm leading-6 text-white/45">{app.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[#d7ff65]/20 bg-[#d7ff65]/[.04] px-3 py-1.5 text-[9px] uppercase tracking-[.1em] text-[#d7ff65]/75">{app.availabilityLabel}</span>
                    {app.version && <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/40">v{app.version}</span>}
                    {app.walkthroughVideoId && <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/45">Intro video</span>}
                  </div>
                </div>
              </Link>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
                <Link href={app.guideUrl} className="text-xs text-white/50 transition hover:text-white">User guide ↗</Link>
                {app.downloadUrl ? (
                  <Link href={`/${app.slug}/download`} className="text-xs text-white/50 transition hover:text-white">Download ↗</Link>
                ) : app.webUrl ? (
                  <a href={app.webUrl} target="_blank" rel="noreferrer" className="text-xs text-white/50 transition hover:text-white">Open experience ↗</a>
                ) : (
                  <Link href={`/${app.slug}`} className="text-xs text-white/50 transition hover:text-white">Explore ↗</Link>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
