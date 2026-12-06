import type { Post, PostCategory } from "@/lib/data";

export type PostSummary = Pick<
  Post,
  "slug" | "title" | "date" | "excerpt" | "author" | "authorImage" | "imageUrl" | "category"
> & { readingTime: number };

export const postCategories: PostCategory[] = [
  "Product development",
  "Web & digital",
  "Engineering & systems",
  "Automation & AI",
];

export function getReadingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function getPostSummary(post: Post): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    date: post.date,
    excerpt: post.excerpt,
    author: post.author,
    authorImage: post.authorImage,
    imageUrl: post.imageUrl,
    category: post.category,
    readingTime: getReadingTime(post.content),
  };
}

export function sortPosts<T extends Pick<Post, "date">>(items: T[]) {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
