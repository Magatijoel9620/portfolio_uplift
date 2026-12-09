import Link from "next/link";
import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import AboutWorkRing from "@/components/AboutWorkRing";
import AboutHero from "@/components/AboutHero";
import SkillsExpertise from "@/components/SkillsExpertise";
import AboutScrollReveals from "@/components/AboutScrollReveals";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "About Magati Joel | Hempon.dev",
  description: "Meet Magati Joel, a full-stack developer and IT solutions specialist building practical websites, business systems, mobile applications and digital tools.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Magati Joel | Hempon.dev",
    description: "The person, experience and principles behind the work at Hempon.dev.",
    url: "/about",
    type: "profile",
  },
};

const focusAreas = [
  {
    title: "Websites & digital experiences",
    description:
      "Modern websites and landing experiences that communicate clearly, work across devices and help people take the next step.",
  },
  {
    title: "Business systems & applications",
    description:
      "Purpose-built software that brings everyday operations, records and workflows into more useful digital tools.",
  },
  {
    title: "Mobile products",
    description:
      "Cross-platform applications designed around real usage, practical workflows and dependable experiences.",
  },
  {
    title: "Automation & AI integration",
    description:
      "Thoughtful automation and AI-powered capabilities that support people and reduce repetitive work.",
  },
];

const principles = [
  {
    title: "Understand before building",
    description:
      "Start with the people, process and problem. The right solution should fit the work instead of adding complexity.",
  },
  {
    title: "Build for the long term",
    description:
      "Readable code, maintainable architecture and considered technical choices matter beyond the first release.",
  },
  {
    title: "Make it useful and usable",
    description:
      "A solution should be technically sound, intuitive to use and accessible across the devices people rely on.",
  },
];

export default function AboutPage() {
  return (
    <>
      <main className="grid-noise min-h-screen">
        <div className="container max-w-6xl py-12 md:py-20">
        <AboutHero />
        <AboutScrollReveals>
        <section className="mt-20 md:mt-24" aria-labelledby="story-heading" data-about-reveal>
          <div className="mb-8 max-w-2xl" data-about-reveal-item>
            <p className="eyebrow">A little background</p>
            <h2 id="story-heading" className="display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              My story<span className="accent">.</span>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article data-about-reveal-item className="rounded-2xl border border-white/10 bg-white/[.025] p-6 sm:p-8">
              <span className="eyebrow">Where it started</span>
              <h3 className="mt-4 text-xl font-semibold">From curiosity to development</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                My interest in technology started with wanting to understand how computers,
                networks, websites and applications work. That curiosity gradually grew into
                practical development skills as I began building websites, mobile applications,
                automation tools and business systems. Each project has been another opportunity
                to learn, experiment and turn an idea into something useful.
              </p>
            </article>
            <article data-about-reveal-item className="rounded-2xl border border-white/10 bg-white/[.025] p-6 sm:p-8">
              <span className="eyebrow">Putting it into practice</span>
              <h3 className="mt-4 text-xl font-semibold">Technology beyond the screen</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Working in IT within a professional services environment has shown me that
                technology is most valuable when it improves how people actually work. My
                experience spans supporting office systems, managing infrastructure, improving
                digital workflows and developing tools that make everyday work easier. It keeps
                my approach grounded in both the technical details and the people using the result.
              </p>
            </article>
          </div>
          <p data-about-reveal-item className="mt-6 max-w-3xl border-l border-[var(--accent)]/45 pl-5 text-sm leading-7 text-white/55">
            That combination shapes how I approach a project: understand the environment around the problem, make the experience clear for the people using it, and build on a foundation that can be maintained.
          </p>
        </section>

        <div className="mt-20 md:mt-24" data-about-reveal>
          <AboutWorkRing />
        </div>

        <section className="mt-20 md:mt-24" aria-labelledby="focus-heading" data-about-reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end" data-about-reveal-item>
            <div>
              <p className="eyebrow">What I work on</p>
              <h2 id="focus-heading" className="display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Areas of focus<span className="accent">.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/55">
              A broad, connected skill set — applied where it can make a meaningful difference.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {focusAreas.map((item) => (
              <article key={item.title} data-about-reveal-item className="group rounded-2xl border border-white/10 bg-white/[.02] p-6 transition hover:border-white/20 hover:bg-white/[.035] sm:p-7">
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" className="h-px w-8 bg-[var(--accent)]/55" />
                  <span aria-hidden="true" className="text-white/25 transition group-hover:translate-x-1 group-hover:text-[var(--accent)]">↗</span>
                </div>
                <h3 className="mt-7 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 md:mt-24" aria-labelledby="principles-heading" data-about-reveal>
          <div className="mb-8 max-w-2xl" data-about-reveal-item>
            <p className="eyebrow">How I approach the work</p>
            <h2 id="principles-heading" className="display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Principles, not shortcuts<span className="accent">.</span>
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {principles.map((item) => (
              <article key={item.title} data-about-reveal-item className="rounded-2xl border border-white/10 p-6">
                <span aria-hidden="true" className="block h-px w-8 bg-[var(--accent)]/60" />
                <h3 className="mt-5 font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <div data-about-reveal>
          <SkillsExpertise />
        </div>

        <section data-about-reveal className="mt-20 overflow-hidden rounded-[2rem] border border-[var(--accent)]/20 bg-[linear-gradient(120deg,rgba(215,255,101,.09),rgba(255,255,255,.025)_55%)] p-7 text-center sm:p-10 md:mt-24">
          <p className="eyebrow" data-about-reveal-item>Available for selected projects</p>
          <h2 data-about-reveal-item className="display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Have an idea worth building?
          </h2>
          <p data-about-reveal-item className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/65">
            I’m open to website development, business systems, automation, mobile applications
            and other technology-focused collaborations. If you have a challenge to solve or an
            idea you want to explore, let’s start with a conversation.
          </p>
          <div data-about-reveal-item className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="ui-btn-primary ui-btn-jelly inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#08090a]">
              Start a conversation ↗
            </Link>
            <Link href="/projects" className="ui-btn-secondary ui-btn-neon inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80">
              Explore my work
            </Link>
            <Link href="/posts" className="ui-btn-secondary inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 py-2.5 text-sm text-white/65">
              Read articles
            </Link>
          </div>
        </section>
        </AboutScrollReveals>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
