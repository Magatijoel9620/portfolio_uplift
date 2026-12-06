import Image from "next/image";
import Link from "next/link";
import type { AppDefinition } from "@/lib/apps";
import { projects } from "@/lib/data";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import VideoShowcase from "@/components/VideoShowcase";

export default function AppPage({ app }: { app: AppDefinition }) {
  const project = app.projectSlug
    ? projects.find((item) => item.slug === app.projectSlug)
    : undefined;
  const screenshots = project?.screenshots ?? [];

  return (
    <main className="grid-noise min-h-screen pt-28">
      <div className="container py-10 md:py-16">
        <Link
          href="/apps"
          className="mono text-[10px] uppercase tracking-[.2em] text-white/35 transition hover:text-white"
        >
          ← Products & applications
        </Link>

        <section className="mt-9 grid items-center gap-9 lg:grid-cols-[1fr_.95fr]">
          <div>
            <p className="eyebrow">{app.kicker}</p>
            <h1 className="display mt-4 max-w-4xl text-6xl font-semibold leading-[.9] md:text-8xl">
              {app.name}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/55 md:text-lg">
              {app.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {app.downloadUrl && (
                <Link
                  href={`/${app.slug}/download`}
                  className="ui-btn-primary rounded-full bg-[#f1f2ed] px-6 py-3 text-sm font-medium text-black"
                >
                  Get the app ↗
                </Link>
              )}
              <Link
                href={app.guideUrl}
                className="ui-btn-secondary rounded-full border border-white/15 px-6 py-3 text-sm text-white/75"
              >
                Read user guide
              </Link>
              {app.webUrl && (
                <a
                  href={app.webUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ui-btn-secondary rounded-full border border-white/15 px-6 py-3 text-sm text-white/75"
                >
                  {app.slug === "civicforge"
                    ? "View design demo ↗"
                    : "Open web app ↗"}
                </a>
              )}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#d7ff65]/25 bg-[#d7ff65]/[.04] px-3 py-2 text-[10px] uppercase tracking-[.12em] text-[#d7ff65]/80">
                {app.availabilityLabel}
              </span>
              {app.version && (
                <span className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[.12em] text-white/45">
                  Release {app.version}
                </span>
              )}
              <span className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[.12em] text-white/45">
                {app.platform}
              </span>
            </div>
          </div>

          <div className="relative aspect-[1.3] overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#101213] md:rounded-[2rem]">
            <Image
              src={app.image}
              alt={`${app.name} product preview`}
              fill
              sizes="(max-width: 1024px) 94vw, 46vw"
              className="object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 pt-20">
              <p className="text-sm font-medium text-white">{app.name}</p>
              <p className="mt-1 text-xs text-white/55">{app.accent}</p>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-8 border-y border-white/10 py-10 md:grid-cols-[.6fr_1.4fr]">
          <div>
            <p className="eyebrow">Designed around real workflows</p>
            <p className="mt-3 text-sm leading-7 text-white/40">
              {app.version ? `Current release · ${app.version}` : app.platform}
            </p>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {app.features.map((feature) => (
              <div
                key={feature}
                className="border-b border-white/10 py-4 text-sm text-white/65"
              >
                <span
                  aria-hidden="true"
                  className="mr-3 inline-block size-1.5 rounded-full bg-[#d7ff65]/70 align-middle"
                />
                {feature}
              </div>
            ))}
          </div>
        </section>

        {screenshots.length > 0 && (
          <section className="mt-16">
            <div className="max-w-2xl">
              <p className="eyebrow">Product interface</p>
              <h2 className="mt-3 text-3xl font-medium text-white md:text-4xl">
                A closer look at {app.name}.
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/45">
                Browse the available product screens and open any image for a
                closer view.
              </p>
            </div>
            <ScreenshotGallery
              title={`${app.name} product screens`}
              screenshots={screenshots}
              layout="carousel"
            />
          </section>
        )}

        <VideoShowcase
          title={app.walkthroughTitle ?? `${app.name} walkthrough`}
          description="See how the product is introduced and how its main experience fits together."
          videoId={app.walkthroughVideoId}
          placeholderLabel={`${app.name} walkthrough coming soon`}
        />

        <section className="mt-16 grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.6rem] border border-white/10 bg-[#101213] p-6 md:p-8">
            <p className="eyebrow">Get started</p>
            <h2 className="mt-3 text-2xl font-medium text-white">
              {app.downloadUrl
                ? "Find the current release."
                : "Open the product experience."}
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/45">
              {app.downloadUrl
                ? "Use the official download page for the current distribution route and release information."
                : "Open the published web experience or explore the design demo using the official link."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {app.downloadUrl && (
                <Link
                  href={`/${app.slug}/download`}
                  className="ui-btn-primary rounded-full bg-white px-5 py-3 text-sm font-medium text-black"
                >
                  Download page ↗
                </Link>
              )}
              {app.webUrl && (
                <a
                  href={app.webUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ui-btn-secondary rounded-full border border-white/15 px-5 py-3 text-sm text-white/70"
                >
                  Open experience ↗
                </a>
              )}
            </div>
          </div>
          <div className="rounded-[1.6rem] border border-white/10 bg-white/[.02] p-6 md:p-8">
            <p className="eyebrow">Learn the workflow</p>
            <h2 className="mt-3 text-2xl font-medium text-white">
              Use the product guide.
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/45">
              Find practical guidance for the product&apos;s core tasks, with
              walkthrough videos appearing here as they become available.
            </p>
            <Link
              href={app.guideUrl}
              className="ui-btn-secondary mt-6 inline-flex rounded-full border border-white/15 px-5 py-3 text-sm text-white/75"
            >
              Open {app.name} guide ↗
            </Link>
          </div>
        </section>

        {app.projectSlug && (
          <section className="mt-12 flex flex-col gap-4 rounded-[1.6rem] border border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <p className="eyebrow">Behind the product</p>
              <h2 className="mt-3 text-xl font-medium text-white">
                Explore the project story.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-white/45">
                See the wider project context, implementation areas and
                available interface references.
              </p>
            </div>
            <Link
              href={`/projects/${app.projectSlug}`}
              className="ui-btn-secondary inline-flex shrink-0 rounded-full border border-white/15 px-5 py-3 text-sm text-white/75"
            >
              View project details ↗
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
