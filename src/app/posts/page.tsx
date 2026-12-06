import type { Metadata } from "next";
import Link from "next/link";
import PostArchive from "@/components/PostArchive";
import SiteFooter from "@/components/SiteFooter";
import { posts } from "@/lib/data";
import { getPostSummary, postCategories, sortPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Insights — Product, Engineering & Digital Experiences",
  description: "Notes from Hempon Group on building digital products, business systems, websites, automation and useful software.",
  alternates: { canonical: "/posts" },
  openGraph: {
    title: "Insights — HEMPON.DEV",
    description: "Ideas, decisions and lessons from the work behind digital products and systems.",
    url: "/posts",
    type: "website",
  },
};

export default function PostsPage() {
  const summaries = sortPosts(posts).map(getPostSummary);
  const categoryCount = postCategories.length;

  return (
    <main className="grid-noise min-h-screen pb-24 pt-28 md:pb-32 md:pt-36">
      <header className="container max-w-6xl border-b border-white/10 pb-10 md:pb-14">
        <div className="max-w-4xl">
          <p className="eyebrow">Hempon.dev / Insights</p>
          <h1 className="display mt-5 text-5xl font-semibold leading-[.9] sm:text-7xl md:text-8xl">Thinking through<br className="hidden sm:block" /> the work.</h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
            Field notes on product development, engineering decisions, digital experiences and the lessons that emerge while building useful systems.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[.16em] text-white/35">
            <span>{posts.length} published articles</span>
            <span>{categoryCount} topic areas</span>
            <Link href="/#insights" className="text-[#d7ff65] transition hover:text-white">Featured on the homepage ↗</Link>
          </div>
        </div>
      </header>
      <div className="container">
        <PostArchive posts={summaries} />
      </div>
      <SiteFooter />
    </main>
  );
}
