import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { defaultLocale, type Locale } from "@/i18n/config";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  content: string;
};

// Les articles vivent dans content/blog/*.md (français) et
// content/blog/en/*.md (anglais), avec un frontmatter (title, description,
// date, category). Ils sont lus au moment du build, côté serveur
// uniquement : ce module ne doit pas être importé par un composant client.
const CONTENT_ROOT = path.join(process.cwd(), "content", "blog");

function contentDir(locale: Locale): string {
  return locale === defaultLocale ? CONTENT_ROOT : path.join(CONTENT_ROOT, locale);
}

const MONTHS: Record<string, number> = {
  janvier: 0,
  février: 1,
  fevrier: 1,
  mars: 2,
  avril: 3,
  mai: 4,
  juin: 5,
  juillet: 6,
  août: 7,
  aout: 7,
  septembre: 8,
  octobre: 9,
  novembre: 10,
  décembre: 11,
  decembre: 11,
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function parsePostDate(value: string): number {
  const trimmed = value.trim();
  // Français : « 13 décembre 2026 ».
  const fr = trimmed.match(/^(\d{1,2})\s+([a-zéû]+)\s+(\d{4})$/i);
  if (fr) {
    const month = MONTHS[fr[2].toLowerCase()];
    if (month !== undefined) return new Date(Number(fr[3]), month, Number(fr[1])).getTime();
  }
  // Anglais : « December 13, 2026 ».
  const en = trimmed.match(/^([a-z]+)\s+(\d{1,2}),\s*(\d{4})$/i);
  if (en) {
    const month = MONTHS[en[1].toLowerCase()];
    if (month !== undefined) return new Date(Number(en[3]), month, Number(en[2])).getTime();
  }
  return 0;
}

function frontmatterField(frontmatter: string, name: string): string | undefined {
  return frontmatter
    .match(new RegExp(`^${name}:\\s*["']?(.+?)["']?\\s*$`, "m"))?.[1]
    ?.trim();
}

function stripFrontmatter(source: string): string {
  return source.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*(?:\r?\n|$)/, "");
}

async function loadBlogPosts(locale: Locale): Promise<BlogPost[]> {
  let entries;
  try {
    entries = await readdir(contentDir(locale), { withFileTypes: true });
  } catch {
    return [];
  }

  const posts: BlogPost[] = [];
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".md")) continue;
    const slug = entry.name.replace(/\.md$/i, "");
    const source = await readFile(path.join(contentDir(locale), entry.name), "utf8");
    const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/m)?.[1] ?? "";
    const title = frontmatterField(frontmatter, "title") ?? slug.replace(/-/g, " ");
    const description = frontmatterField(frontmatter, "description") ?? "";
    const date = frontmatterField(frontmatter, "date") ?? "";
    const category = frontmatterField(frontmatter, "category") ?? "";
    posts.push({ slug, title, description, date, category, content: stripFrontmatter(source).trim() });
  }

  // Les plus récents d'abord.
  posts.sort((a, b) => parsePostDate(b.date) - parsePostDate(a.date));
  return posts;
}

const cachedPosts = new Map<Locale, Promise<BlogPost[]>>();

export function getBlogPosts(locale: Locale): Promise<BlogPost[]> {
  const cached = cachedPosts.get(locale);
  if (cached) return cached;
  const loaded = loadBlogPosts(locale);
  cachedPosts.set(locale, loaded);
  return loaded;
}

export async function getPost(locale: Locale, slug: string): Promise<BlogPost | undefined> {
  const posts = await getBlogPosts(locale);
  return posts.find((post) => post.slug === slug);
}
