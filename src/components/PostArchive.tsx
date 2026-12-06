"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PostCategory } from "@/lib/data";
import { formatPostDate, postCategories, type PostSummary } from "@/lib/posts";
import { getImageDimensions } from "@/lib/image-dimensions";

type Props = { posts: PostSummary[] };

function ArticleCard({ post, variant = "wall" }: { post: PostSummary; variant?: "lead" | "support" | "wall" }) {
  const dimensions = getImageDimensions(post.imageUrl);
  return (
    <article className={`editorial-archive-card editorial-archive-${variant} group`}>
      <Link href={`/posts/${post.slug}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7ff65]">
        <div className="editorial-archive-media" style={{ aspectRatio: `${dimensions.width} / ${dimensions.height}` }}>
          <Image src={post.imageUrl} alt={`${post.title} cover`} fill sizes={variant === "lead" ? "(max-width: 768px) 92vw, 58vw" : "(max-width: 640px) 92vw, 30vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
          <span className="editorial-archive-category">{post.category}</span>
        </div>
        <div className="editorial-archive-copy">
          <p className="mono text-[9px] uppercase tracking-[.13em] text-white/38">{formatPostDate(post.date)} <span className="px-1.5 text-white/20">·</span> {post.readingTime} min read</p>
          <h3 className={variant === "lead" ? "mt-3 text-2xl font-medium leading-tight sm:text-3xl" : "mt-3 text-lg font-medium leading-snug"}>{post.title}</h3>
          <p className="mt-3 text-sm leading-6 text-white/48">{post.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-white/70">Read article <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span></span>
        </div>
      </Link>
    </article>
  );
}

gsap.registerPlugin(ScrollTrigger);

export default function PostArchive({ posts }: Props) {
  const archiveRef = useRef<HTMLElement>(null);
  const [category, setCategory] = useState<PostCategory | "All insights">("All insights");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All insights" || post.category === category;
      const matchesQuery = !normalizedQuery || [post.title, post.excerpt, post.category, post.author]
        .some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesQuery;
    });
  }, [category, posts, query]);

  function clearFilters() {
    setCategory("All insights");
    setQuery("");
  }

  const featuredPosts = filteredPosts.slice(0, 3);
  const remainingPosts = filteredPosts.slice(3);

  useLayoutEffect(() => {
    const archive = archiveRef.current;
    if (!archive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".editorial-archive-card", archive);
      if (!cards.length) return;
      gsap.fromTo(cards, { autoAlpha: 0, y: 24 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "opacity,visibility,transform",
        scrollTrigger: { trigger: archive, start: "top 84%", once: true },
      });
    }, archive);
    return () => context.revert();
  }, [filteredPosts]);

  return (
    <section ref={archiveRef} aria-labelledby="archive-heading" className="mt-16 md:mt-20">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">The archive</p>
          <h2 id="archive-heading" className="display mt-3 text-3xl font-semibold md:text-4xl">Browse the writing.</h2>
        </div>
        <label className="archive-search w-full md:max-w-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>
          <span className="sr-only">Search articles</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles, topics…" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter articles by category">
        {(["All insights", ...postCategories] as const).map((item) => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`archive-filter ${category === item ? "is-active" : ""}`}>
            {item}
          </button>
        ))}
      </div>

      <div className="archive-results-line" aria-live="polite">
        <span>{filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}</span>
        {(category !== "All insights" || query) && <button type="button" onClick={clearFilters} className="text-[#d7ff65] transition hover:text-white">Clear filters ×</button>}
      </div>

      {filteredPosts.length > 0 ? (
        <>
          <div className="editorial-archive-featured">
            {featuredPosts.map((post, index) => <ArticleCard key={post.slug} post={post} variant={index === 0 ? "lead" : "support"} />)}
          </div>
          {remainingPosts.length > 0 && (
            <div className="editorial-archive-wall" aria-label="More articles">
              {remainingPosts.map((post) => <ArticleCard key={post.slug} post={post} />)}
            </div>
          )}
        </>
      ) : (
        <div className="archive-empty">
          <p className="text-lg font-medium text-white">No articles match that search.</p>
          <p className="mt-2 text-sm text-white/45">Try another phrase or clear the current filters.</p>
          <button type="button" onClick={clearFilters} className="ui-btn-text mt-5 inline-flex text-sm text-[#d7ff65]">Show all articles ↗</button>
        </div>
      )}
    </section>
  );
}
