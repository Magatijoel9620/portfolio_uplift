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

  useLayoutEffect(() => {
    const archive = archiveRef.current;
    if (!archive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".archive-post-card", archive);
      if (!cards.length) return;
      gsap.fromTo(cards, { autoAlpha: 0, y: 24 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.055,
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
        <span>{category === "All insights" ? "Across the insights archive" : category}</span>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="project-masonry" aria-label="Insights articles">
          {filteredPosts.map((post) => {
            const dimensions = getImageDimensions(post.imageUrl);
            return (
              <article key={post.slug} className="project-masonry-item archive-post-card">
                <Link href={`/posts/${post.slug}`} className="archive-project-card group">
                  <div className="archive-project-media" style={{ aspectRatio: `${dimensions.width} / ${dimensions.height}` }}>
                    <Image
                      src={post.imageUrl}
                      alt={`${post.title} article cover`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="archive-project-category">{post.category}</span>
                    <span aria-hidden="true" className="archive-project-open">↗</span>
                  </div>
                  <div className="px-1 pb-2 pt-4">
                    <p className="mono text-[9px] uppercase tracking-[.13em] text-white/38">{formatPostDate(post.date)} <span className="px-1.5 text-white/20">·</span> {post.readingTime} min read</p>
                    <h3 className="mt-2 text-lg font-medium leading-snug tracking-tight sm:text-xl">{post.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/45">{post.excerpt}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      <span className="archive-tag">{post.category}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] uppercase tracking-[.13em] text-white/35">
                      <span>{post.readingTime} min read</span>
                      <span className="text-white/60 transition-colors group-hover:text-[#d7ff65]">Read article ↗</span>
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
          <h2 className="mt-3 text-2xl font-medium">No articles in this view.</h2>
          <p className="mt-2 text-sm text-white/45">Try another category or a broader search term.</p>
          <button type="button" onClick={clearFilters} className="ui-btn-secondary mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/75">Reset filters</button>
        </div>
      )}
    </section>
  );
}
