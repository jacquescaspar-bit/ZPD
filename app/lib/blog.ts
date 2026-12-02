import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/** Blog posts in content/blog/ must use Australian English (en-AU). See scripts/check-blog-locale.mjs */
const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  year: number;
  quarter: 1 | 2 | 3 | 4;
  excerpt: string;
  pinned?: boolean;
  readMinutes?: number;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const estimateReadMinutes = (content: string): number =>
  Math.max(3, Math.round(content.split(/\s+/).length / 200));

// gray-matter turns an unquoted YAML date into a Date. String(date) is a
// weekday sentence, so sorting that puts "Wed" after "Mon" instead of by day.
const formatDate = (value: unknown): string => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return String(value).slice(0, 10);
};

const parseFile = (filename: string): BlogPost => {
  const filePath = path.join(BLOG_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  const year = Number(data.year);
  const quarter = Number(data.quarter) as 1 | 2 | 3 | 4;

  return {
    slug: String(data.slug),
    title: String(data.title),
    date: formatDate(data.date),
    year,
    quarter,
    excerpt: String(data.excerpt),
    pinned: Boolean(data.pinned),
    readMinutes: estimateReadMinutes(content),
    content: content.trim(),
  };
};

let cache: BlogPost[] | null = null;

export const getAllPosts = (): BlogPost[] => {
  if (cache) return cache;
  if (!fs.existsSync(BLOG_DIR)) return [];

  cache = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parseFile)
    .sort((a, b) => b.date.localeCompare(a.date));

  return cache;
};

export const getPostBySlug = (slug: string): BlogPost | null =>
  getAllPosts().find((p) => p.slug === slug) ?? null;

export const getAllSlugs = (): string[] => getAllPosts().map((p) => p.slug);
