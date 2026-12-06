import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/data";
import { formatPostDate, getPostSummary, sortPosts } from "@/lib/posts";

export default function EditorialSection() {
  const latest = sortPosts(posts).slice(0, 3).map(getPostSummary);
  const [featured, ...supporting] = latest;
  if (!featured) return null;

  return (
    <section id="insights" className="border-y border-white/10 bg-white/[.015]">
      <div className="container py-24 md:py-32">
        <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Notes from the work</p>
            <h2 className="display mt-4 max-w-3xl text-4xl font-semibold leading-[.94] md:text-6xl">Ideas, decisions<br className="hidden sm:block" /> and lessons in practice.</h2>
          </div>
          <Link href="/posts" className="ui-btn-text inline-flex w-fit items-center gap-3 border-b border-white/15 pb-2 text-sm text-white/75">Explore all insights <span aria-hidden="true">↗</span></Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
          <Link href={`/posts/${featured.slug}`} className="editorial-featured group relative isolate flex min-h-[25rem] overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#101213] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7ff65] sm:min-h-[31rem]">
            <Image src={featured.imageUrl} alt={`${featured.title} cover`} fill sizes="(max-width: 1024px) 92vw, 58vw" className="-z-20 object-cover transition duration-700 group-hover:scale-[1.035]" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/5" />
            <div className="mt-auto w-full p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[.14em] text-white/65"><span className="rounded-full border border-white/20 bg-black/25 px-3 py-1.5 backdrop-blur">Featured insight</span><span>{featured.category}</span></div>
              <h3 className="display mt-5 max-w-3xl text-3xl font-semibold leading-[.98] text-white sm:text-4xl md:text-5xl">{featured.title}</h3>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">{featured.excerpt}</p>
              <p className="mono mt-6 text-[9px] uppercase tracking-[.14em] text-white/45">{formatPostDate(featured.date)} <span className="px-1.5">·</span> {featured.readingTime} min read</p>
            </div>
          </Link>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {supporting.map((post) => (
              <Link key={post.slug} href={`/posts/${post.slug}`} className="editorial-supporting-card group grid min-h-44 grid-cols-[7rem_minmax(0,1fr)] overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#101213] transition hover:border-white/20 sm:grid-cols-[8.5rem_minmax(0,1fr)] lg:min-h-0 lg:grid-cols-[8.5rem_minmax(0,1fr)]">
                <div className="relative min-h-full overflow-hidden bg-white/[.03]"><Image src={post.imageUrl} alt="" fill sizes="136px" className="object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="flex min-w-0 flex-col justify-center p-4 sm:p-5">
                  <p className="mono text-[8px] uppercase tracking-[.12em] text-white/38">{post.category} <span className="px-1">·</span> {post.readingTime} min</p>
                  <h3 className="mt-2 line-clamp-3 text-base font-medium leading-snug text-white transition group-hover:text-[#d7ff65]">{post.title}</h3>
                  <span className="mt-3 text-xs text-white/45">Read insight ↗</span>
                </div>
              </Link>
            ))}
            <div className="flex items-center justify-between rounded-[1.4rem] border border-dashed border-white/12 p-5 sm:col-span-2 lg:col-span-1">
              <p className="max-w-xs text-sm leading-6 text-white/45">Notes on products, engineering, digital experiences and the work behind them.</p>
              <Link href="/posts" aria-label="Browse all insights" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-white transition hover:border-[#d7ff65]/50 hover:text-[#d7ff65]">↗</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
