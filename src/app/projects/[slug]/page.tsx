import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { getAppByProjectSlug } from "@/lib/apps";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import VideoShowcase from "@/components/VideoShowcase";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found | Hempon.dev" };
  return {
    title: `${project.title} | Projects | Hempon.dev`,
    description: project.description,
    openGraph: { title: project.title, description: project.description, images: [project.imageUrl] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const app = getAppByProjectSlug(slug);
  const externalLink = project.liveUrl || app?.webUrl;
  const isInternalLink = externalLink?.startsWith("/");
  const isProductExperience = Boolean(app);

  return (
    <main className="grid-noise min-h-screen pt-28">
      <div className="container py-10 md:py-16">
        <Link href="/projects" className="mono text-[10px] uppercase tracking-[.2em] text-white/35 transition hover:text-white">
          ← Projects & case studies
        </Link>

        <header className="mt-10 grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="eyebrow">{project.classification ?? "Selected project"}</p>
            <h1 className="display mt-4 max-w-5xl text-5xl font-semibold leading-[.92] sm:text-6xl md:text-8xl">
              {project.title}
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-white/55 md:text-lg">{project.description}</p>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {project.tags.filter(Boolean).map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/[.025] px-3 py-2 text-[10px] uppercase tracking-[.1em] text-white/45">{tag}</span>
            ))}
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#101213] md:mt-14 md:rounded-[2rem]">
          <Image src={project.imageUrl} alt={`${project.title} project cover`} fill priority sizes="(max-width: 1024px) 94vw, 84vw" className="object-cover" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-5 pt-20 md:p-8 md:pt-28">
            <p className="text-xs uppercase tracking-[.18em] text-white/65">{project.archiveCategory ?? "Portfolio project"}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_.58fr]">
          <div className="space-y-12">
            <section>
              <p className="eyebrow">Project context</p>
              <h2 className="mt-3 text-2xl font-medium text-white md:text-3xl">The experience and the work behind it.</h2>
              <p className="mt-5 whitespace-pre-line text-sm leading-8 text-white/55 md:text-base">{project.longDescription}</p>
            </section>

            <section className="border-t border-white/10 pt-9">
              <p className="eyebrow">Implementation focus</p>
              <div className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {project.tags.filter(Boolean).map((tag) => (
                  <div key={tag} className="flex items-center gap-3 border-b border-white/10 py-4 text-sm text-white/65">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#d7ff65]/70" />
                    {tag}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-[1.6rem] border border-white/10 bg-[#101213] p-6 md:sticky md:top-28 md:p-7">
            <p className="eyebrow">Project record</p>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-[10px] uppercase tracking-[.16em] text-white/30">Classification</dt>
                <dd className="mt-1 text-sm text-white/80">{project.classification ?? "Portfolio project"}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[.16em] text-white/30">Project area</dt>
                <dd className="mt-1 text-sm text-white/70">{project.archiveCategory ?? "General"}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[.16em] text-white/30">Technology & scope</dt>
                <dd className="mt-1 text-sm leading-6 text-white/60">{project.tags.filter(Boolean).join(" · ")}</dd>
              </div>
              {project.evidenceNote && (
                <div className="border-t border-white/10 pt-5">
                  <dt className="text-[10px] uppercase tracking-[.16em] text-white/30">Reference & evidence</dt>
                  <dd className="mt-2 text-sm leading-6 text-white/50">{project.evidenceNote}</dd>
                </div>
              )}
            </dl>

            <div className="mt-7 flex flex-col gap-3">
              {externalLink && (
                <a href={externalLink} target={isInternalLink ? undefined : "_blank"} rel={isInternalLink ? undefined : "noreferrer"} className="ui-btn-primary inline-flex justify-center rounded-full bg-[#f1f2ed] px-5 py-3 text-sm font-medium text-black">
                  {isInternalLink ? "Explore project experience ↗" : "Open live experience ↗"}
                </a>
              )}
              {app && (
                <Link href={`/${app.slug}`} className="ui-btn-secondary inline-flex justify-center rounded-full border border-white/15 px-5 py-3 text-sm text-white/75">
                  Explore {app.name} product ↗
                </Link>
              )}
              {project.caseStudyUrl && (
                <Link href={project.caseStudyUrl} className="ui-btn-secondary inline-flex justify-center rounded-full border border-white/15 px-5 py-3 text-sm text-white/75">
                  Read project experience ↗
                </Link>
              )}
              <a href={`mailto:hempongroup@gmail.com?subject=${encodeURIComponent(`Enquiry about a project like ${project.title}`)}`} className="ui-btn-secondary inline-flex justify-center rounded-full border border-white/15 px-5 py-3 text-sm text-white/55">
                Discuss a similar project ↗
              </a>
            </div>
          </aside>
        </div>

        {project.screenshots.length > 0 && (
          <section className="mt-20 border-t border-white/10 pt-10">
            <div className="max-w-2xl">
              <p className="eyebrow">Inside the experience</p>
              <h2 className="mt-3 text-3xl font-medium text-white md:text-4xl">Screens, details and interface moments.</h2>
              <p className="mt-3 text-sm leading-7 text-white/45">Explore the available visual references. Select any image to open the full gallery.</p>
            </div>
            <ScreenshotGallery title={project.title} screenshots={project.screenshots} layout="masonry" />
          </section>
        )}

        {(project.walkthroughVideoId || isProductExperience) && (
          <VideoShowcase
            title={project.walkthroughTitle ?? `${project.title} walkthrough`}
            description="A video overview of the project experience. Additional walkthroughs can be added to this project record as they are published."
            videoId={project.walkthroughVideoId}
            placeholderLabel="Project walkthrough coming soon"
          />
        )}

        {app && (
          <section className="mt-16 flex flex-col gap-5 rounded-[1.7rem] border border-[#d7ff65]/15 bg-[#d7ff65]/[.035] p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <p className="eyebrow">Connected product</p>
              <h2 className="mt-3 text-2xl font-medium text-white">{app.name}</h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-white/45">Continue from this project story to the product page, user guide and current distribution options.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href={`/${app.slug}`} className="ui-btn-primary rounded-full bg-[#f1f2ed] px-5 py-3 text-sm font-medium text-black">Product page ↗</Link>
              <Link href={app.guideUrl} className="ui-btn-secondary rounded-full border border-white/15 px-5 py-3 text-sm text-white/70">User guide ↗</Link>
            </div>
          </section>
        )}

        <p className="mt-10 text-[11px] leading-5 text-white/30">Project descriptions and visuals are portfolio references. No performance figures or business outcomes are implied unless explicitly documented.</p>
      </div>
    </main>
  );
}
