import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { apps } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Products & Applications | Hempon.dev",
  description: "Explore Hempon Group digital products, current availability, product walkthroughs, downloads and practical user guides.",
};

export default function AppsPage() {
  return (
    <main className="grid-noise min-h-screen pt-28">
      <div className="container py-10 md:py-16">
        <header className="max-w-4xl">
          <p className="eyebrow">Products & applications</p>
          <h1 className="display mt-4 text-6xl font-semibold leading-[.9] md:text-8xl">Digital products built around real workflows.</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/50 md:text-lg">
            Explore product experiences, current release information, interface previews and practical user guides. Published products, web apps and design demos are identified clearly.
          </p>
        </header>

        <div className="mt-12 flex flex-wrap gap-3 border-y border-white/10 py-5">
          <span className="text-xs text-white/40">Explore the collection</span>
          <span className="text-xs text-white/25">·</span>
          <span className="text-xs text-white/40">Downloads</span>
          <span className="text-xs text-white/25">·</span>
          <span className="text-xs text-white/40">Web apps</span>
          <span className="text-xs text-white/25">·</span>
          <span className="text-xs text-white/40">Design demos</span>
          <span className="text-xs text-white/25">·</span>
          <span className="text-xs text-white/40">User guides</span>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {apps.map((app) => (
            <article key={app.slug} className="group flex min-w-0 flex-col overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#101213] transition duration-300 hover:-translate-y-1 hover:border-white/20">
              <Link href={`/${app.slug}`} className="relative block aspect-[1.55] overflow-hidden">
                <Image src={app.image} alt={`${app.name} product preview`} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[9px] uppercase tracking-[.16em] text-white/65 backdrop-blur-md">{app.kicker}</span>
                <span className="absolute bottom-4 left-5 text-sm font-medium text-white">Explore product ↗</span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="mono text-[9px] uppercase tracking-[.18em] text-[#d7ff65]/65">{app.accent}</p>
                    <h2 className="mt-2 text-2xl font-medium text-white">{app.name}</h2>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-white/48">{app.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#d7ff65]/20 bg-[#d7ff65]/[.04] px-3 py-1.5 text-[9px] uppercase tracking-[.1em] text-[#d7ff65]/75">{app.availabilityLabel}</span>
                  {app.version && <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/40">v{app.version}</span>}
                  {app.walkthroughVideoId && <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/45">Intro video</span>}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2 border-t border-white/10 pt-5">
                  <Link href={app.guideUrl} className="ui-btn-secondary rounded-full border border-white/15 px-3 py-2.5 text-center text-xs text-white/70 transition hover:bg-white/[.06]">User guide ↗</Link>
                  {app.downloadUrl ? (
                    <Link href={`/${app.slug}/download`} className="ui-btn-primary rounded-full bg-[#f1f2ed] px-3 py-2.5 text-center text-xs font-medium text-black">Download ↗</Link>
                  ) : app.webUrl ? (
                    <a href={app.webUrl} target="_blank" rel="noreferrer" className="ui-btn-secondary rounded-full border border-white/15 px-3 py-2.5 text-center text-xs text-white/70 transition hover:bg-white/[.06]">{app.slug === "civicforge" ? "View demo ↗" : "Open app ↗"}</a>
                  ) : (
                    <Link href={`/${app.slug}`} className="ui-btn-secondary rounded-full border border-white/15 px-3 py-2.5 text-center text-xs text-white/70">Explore ↗</Link>
                  )}
                </div>
                {app.projectSlug && <Link href={`/projects/${app.projectSlug}`} className="mt-4 text-center text-[11px] text-white/35 transition hover:text-white/70">Related project story ↗</Link>}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-9 max-w-3xl text-xs leading-6 text-white/30">
          Availability labels describe the links and release information currently listed for each product. Follow the relevant product page for the latest distribution details.
        </p>
      </div>
    </main>
  );
}
