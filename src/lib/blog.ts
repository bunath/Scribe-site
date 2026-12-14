import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  content: string;
};

// Les articles vivent dans content/blog/*.md, avec un frontmatter
// (title, description, date, category). Ils sont lus au moment du build,
// côté serveur uniquement : ce module ne doit pas être importé par un
// composant client.
const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

const FRENCH_MONTHS: Record<string, number> = {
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
};

function parseFrenchDate(value: string): number {
  const match = value.trim().match(/^(\d{1,2})\s+([a-zéû]+)\s+(\d{4})$/i);
  if (!match) return 0;
  const month = FRENCH_MONTHS[match[2].toLowerCase()];
  if (month === undefined) return 0;
  return new Date(Number(match[3]), month, Number(match[1])).getTime();
}

function frontmatterField(frontmatter: string, name: string): string | undefined {
  return frontmatter
    .match(new RegExp(`^${name}:\\s*["']?(.+?)["']?\\s*$`, "m"))?.[1]
    ?.trim();
}

function stripFrontmatter(source: string): string {
  return source.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*(?:\r?\n|$)/, "");
}

async function loadBlogPosts(): Promise<BlogPost[]> {
  let entries;
  try {
    entries = await readdir(CONTENT_DIR, { withFileTypes: true });
  } catch {
    return [];
  }

  const posts: BlogPost[] = [];
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".md")) continue;
    const slug = entry.name.replace(/\.md$/i, "");
    const source = await readFile(path.join(CONTENT_DIR, entry.name), "utf8");
    const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/m)?.[1] ?? "";
    const title = frontmatterField(frontmatter, "title") ?? slug.replace(/-/g, " ");
    const description = frontmatterField(frontmatter, "description") ?? "";
    const date = frontmatterField(frontmatter, "date") ?? "";
    const category = frontmatterField(frontmatter, "category") ?? "";
    posts.push({ slug, title, description, date, category, content: stripFrontmatter(source).trim() });
  }

  // Les plus récents d'abord.
  posts.sort((a, b) => parseFrenchDate(b.date) - parseFrenchDate(a.date));
  return posts;
}

let cachedPosts: Promise<BlogPost[]> | undefined;

export function getBlogPosts(): Promise<BlogPost[]> {
  cachedPosts ??= loadBlogPosts();
  return cachedPosts;
}

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getBlogPosts();
  return posts.find((post) => post.slug === slug);
}
