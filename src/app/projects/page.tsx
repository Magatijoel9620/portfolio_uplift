import type { Metadata } from "next";
import Link from "next/link";
import ProjectArchive from "@/components/ProjectArchive";
import ProjectCoverflow from "@/components/ProjectCoverflow";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Hempon.dev",
  description:
    "Explore Hempon Group projects, software products, client websites, automation work, reusable starters and independent design concepts.",
};

export default function ProjectsPage() {
  return (
    <main className="container py-16 md:py-24">
      <header className="max-w-5xl border-b border-white/10 pb-10">
        <Link href="/" className="text-xs uppercase tracking-[.18em] text-white/35 transition-colors hover:text-white">← Back home</Link>
        <p className="eyebrow mt-12">Projects & case studies</p>
        <h1 className="display mt-4 text-5xl font-semibold leading-[.9] sm:text-7xl">A record of the systems, products and experiences we build.</h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/55">Explore product builds, client websites, automation work, reusable website starters and independent concepts. Each project is labelled by its type so you can distinguish a live product from a demo or design exploration.</p>
        <div className="mt-6 flex flex-wrap gap-2 text-[10px] uppercase tracking-[.14em] text-white/40">
          <span className="rounded-full border border-white/10 px-3 py-2">{projects.length} documented projects</span>
          <span className="rounded-full border border-white/10 px-3 py-2">Products & apps</span>
          <span className="rounded-full border border-white/10 px-3 py-2">Client & website work</span>
          <span className="rounded-full border border-white/10 px-3 py-2">Starters & concepts</span>
        </div>
      </header>

      <div className="pt-9 md:pt-12">
        <ProjectCoverflow />
      </div>

      <section className="pt-12 md:pt-16" aria-label="Project discovery">
        <ProjectArchive />
      </section>

      <section className="mt-20 rounded-[1.8rem] border border-white/10 bg-white/[.025] p-7 md:p-10">
        <p className="eyebrow">Have a project in mind?</p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display max-w-2xl text-4xl font-semibold md:text-5xl">Let’s discuss the problem you need to solve.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/50">Share the context, the people it needs to serve and what a useful outcome would look like.</p>
          </div>
          <a href="mailto:hempongroup@gmail.com?subject=Project%20enquiry" className="ui-btn-primary inline-flex shrink-0 rounded-full bg-[#d7ff65] px-6 py-3 text-sm font-semibold text-black">Start a project enquiry ↗</a>
        </div>
      </section>
    </main>
  );
}
