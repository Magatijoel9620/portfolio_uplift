import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { posts } from "@/lib/data";
import { formatPostDate, getReadingTime, getPostSummary, sortPosts } from "@/lib/posts";
import { getImageDimensions } from "@/lib/image-dimensions";
import SiteFooter from "@/components/SiteFooter";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/posts/${post.slug}` },
    openGraph: {
      title: `${post.title} — HEMPON.DEV`,
      description: post.excerpt,
      url: `/posts/${post.slug}`,
      images: [{ url: post.imageUrl }],
      type: "article",
      publishedTime: new Date(`${post.date}T00:00:00Z`).toISOString(),
      authors: [post.author],
    },
  };
}

function renderInline(text: string): ReactNode[] {
  const tokenPattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(tokenPattern)) {
    const value = match[0];
    const index = match.index ?? 0;
    if (index > lastIndex) nodes.push(text.slice(lastIndex, index));

    if (value.startsWith("**")) {
      nodes.push(<strong key={index} className="font-semibold text-white">{value.slice(2, -2)}</strong>);
    } else if (value.startsWith("`")) {
      nodes.push(<code key={index} className="rounded bg-white/10 px-1.5 py-0.5 text-[.9em] text-[#d7ff65]">{value.slice(1, -1)}</code>);
    } else {
      const link = value.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const external = /^https?:\/\//.test(link[2]);
        nodes.push(<a key={index} href={link[2]} className="text-[#d7ff65] underline decoration-[#d7ff65]/40 underline-offset-4 hover:decoration-[#d7ff65]" target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{link[1]}</a>);
      }
    }

    lastIndex = index + value.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function headingId(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

function splitMarkdownBlocks(content: string) {
  const blocks: string[] = [];
  let current: string[] = [];
  let inCodeFence = false;

  for (const line of content.trim().split("\n")) {
    if (/^\s*```/.test(line)) inCodeFence = !inCodeFence;
    if (!line.trim() && !inCodeFence) {
      if (current.length) blocks.push(current.join("\n").trim());
      current = [];
      continue;
    }
    current.push(line);
  }

  if (current.length) blocks.push(current.join("\n").trim());
  return blocks.filter(Boolean);
}

function PostContent({ content }: { content: string }) {
  const blocks = splitMarkdownBlocks(content);

  return (
    <div className="article-content space-y-7 text-base leading-8 text-white/65">
      {blocks.map((block, index) => {
        if (/^---+$/.test(block)) return <hr key={index} className="border-white/10" />;

        const codeBlock = block.match(/^```([\w-]*)\n([\s\S]*?)\n```$/);
        if (codeBlock) {
          return <pre key={index} className="overflow-x-auto rounded-2xl border border-white/10 bg-black/35 p-5 text-sm leading-7 text-white/75"><code data-language={codeBlock[1] || undefined}>{codeBlock[2]}</code></pre>;
        }

        const heading = block.match(/^(#{1,6})\s+(.+)$/);
        if (heading) {
          const level = Math.min(heading[1].length + 1, 6);
          const Heading = `h${level}` as "h2" | "h3" | "h4" | "h5" | "h6";
          return <Heading id={headingId(heading[2])} key={index} className="display scroll-mt-28 pt-5 text-2xl font-semibold leading-tight text-white md:text-3xl">{renderInline(heading[2])}</Heading>;
        }

        const lines = block.split("\n");
        if (lines.every((line) => /^[-*]\s+/.test(line))) {
          return <ul key={index} className="list-disc space-y-2 pl-6 marker:text-[#d7ff65]">{lines.map((line, itemIndex) => <li key={itemIndex}>{renderInline(line.replace(/^[-*]\s+/, ""))}</li>)}</ul>;
        }
        if (lines.every((line) => /^\d+\.\s+/.test(line))) {
          return <ol key={index} className="list-decimal space-y-2 pl-6 marker:text-[#d7ff65]">{lines.map((line, itemIndex) => <li key={itemIndex}>{renderInline(line.replace(/^\d+\.\s+/, ""))}</li>)}</ol>;
        }
        if (lines.every((line) => /^>\s?/.test(line))) {
          return <blockquote key={index} className="border-l-2 border-[#d7ff65]/60 pl-5 text-lg leading-8 text-white/80">{lines.map((line, lineIndex) => <p key={lineIndex}>{renderInline(line.replace(/^>\s?/, ""))}</p>)}</blockquote>;
        }
        if (lines.length > 1 && lines.every((line) => /^\|.*\|$/.test(line))) {
          const rows = lines.map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
          const tableRows = rows.filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell)));
          const header = tableRows[0] ?? [];
          const body = tableRows.slice(1);
          if (header.length === 0) return <p key={index}>{renderInline(lines.join(" "))}</p>;
          return (
            <div key={index} className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <thead className="bg-white/[.05] text-white"><tr>{header.map((cell, cellIndex) => <th key={cellIndex} className="border-b border-white/10 px-4 py-3 font-semibold">{renderInline(cell)}</th>)}</tr></thead>
                <tbody>{body.map((row, rowIndex) => <tr key={rowIndex} className="even:bg-white/[.025]">{row.map((cell, cellIndex) => <td key={cellIndex} className="border-b border-white/[.06] px-4 py-3 align-top">{renderInline(cell)}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }

        return <p key={index}>{renderInline(lines.join(" "))}</p>;
      })}
    </div>
  );
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const postIndex = posts.findIndex((item) => item.slug === slug);
  const post = posts[postIndex];
  if (!post) notFound();

  const chronological = sortPosts(posts);
  const currentIndex = chronological.findIndex((item) => item.slug === slug);
  const newerPost = currentIndex > 0 ? chronological[currentIndex - 1] : undefined;
  const olderPost = currentIndex < chronological.length - 1 ? chronological[currentIndex + 1] : undefined;
  const relatedPosts = chronological.filter((item) => item.slug !== slug && item.category === post.category).slice(0, 3);
  const readingTime = getReadingTime(post.content);
  const coverDimensions = getImageDimensions(post.imageUrl);

  return (
    <main className="grid-noise min-h-screen pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="container max-w-6xl">
        <Link href="/posts" className="inline-flex items-center gap-2 text-xs uppercase tracking-[.16em] text-white/45 transition hover:text-white">← All insights</Link>
        <article>
          <header className="mx-auto mt-8 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[.14em] text-white/45">
              <span className="rounded-full border border-[#d7ff65]/25 bg-[#d7ff65]/[.06] px-3 py-1.5 text-[#d7ff65]">{post.category}</span>
              <span>{formatPostDate(post.date)}</span><span aria-hidden="true">·</span><span>{readingTime} min read</span>
            </div>
            <h1 className="display mt-6 text-4xl font-semibold leading-[.95] sm:text-6xl md:text-7xl">{post.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/55">{post.excerpt}</p>
            <div className="mt-7 flex items-center gap-3">
              <div className="relative size-10 overflow-hidden rounded-full border border-white/15"><Image src={post.authorImage} alt="" fill sizes="40px" className="object-cover" /></div>
              <div><p className="text-sm font-medium text-white">{post.author}</p><p className="text-xs text-white/40">Published {formatPostDate(post.date)}</p></div>
            </div>
          </header>

          <div
            className="relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#101213] md:mt-14 md:rounded-[2rem]"
            style={{ aspectRatio: `${coverDimensions.width} / ${coverDimensions.height}` }}
          >
            <Image src={post.imageUrl} alt={`${post.title} cover`} fill priority sizes="(max-width: 1024px) 92vw, 80vw" className="object-cover" />
          </div>

          <div className="mx-auto mt-12 max-w-4xl">
            <PostContent content={post.content} />
          </div>
        </article>

        <section className="mx-auto mt-16 max-w-5xl border-y border-white/10 py-7" aria-label="Article navigation">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>{newerPost ? <Link href={`/posts/${newerPost.slug}`} className="group block rounded-2xl p-4 transition hover:bg-white/[.035]"><span className="eyebrow">Newer article</span><span className="mt-3 block text-base font-medium leading-snug text-white transition group-hover:text-[#d7ff65]">{newerPost.title}</span><span className="mt-3 block text-xs text-white/40">← Previous in the archive</span></Link> : <p className="p-4 text-sm text-white/35">You’re at the latest article.</p>}</div>
            <div className="sm:text-right">{olderPost ? <Link href={`/posts/${olderPost.slug}`} className="group block rounded-2xl p-4 transition hover:bg-white/[.035]"><span className="eyebrow">Older article</span><span className="mt-3 block text-base font-medium leading-snug text-white transition group-hover:text-[#d7ff65]">{olderPost.title}</span><span className="mt-3 block text-xs text-white/40">Continue reading →</span></Link> : <p className="p-4 text-sm text-white/35">You’ve reached the beginning of the archive.</p>}</div>
          </div>
        </section>

        {relatedPosts.length > 0 && (
          <section className="mx-auto mt-16 max-w-5xl" aria-labelledby="related-heading">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Keep exploring</p><h2 id="related-heading" className="display mt-3 text-3xl font-semibold md:text-4xl">Related insights.</h2></div><Link href="/posts" className="ui-btn-text text-sm text-white/65">All articles ↗</Link></div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((item) => {
                const summary = getPostSummary(item);
                return <Link key={item.slug} href={`/posts/${item.slug}`} className="group rounded-2xl border border-white/10 bg-[#101213] p-5 transition hover:border-white/20"><span className="text-[9px] uppercase tracking-[.13em] text-white/35">{item.category} · {summary.readingTime} min read</span><h3 className="mt-3 text-base font-medium leading-snug text-white transition group-hover:text-[#d7ff65]">{item.title}</h3><p className="mt-3 line-clamp-2 text-sm leading-6 text-white/45">{item.excerpt}</p></Link>;
              })}
            </div>
          </section>
        )}
      </div>
      <SiteFooter />
    </main>
  );
}
