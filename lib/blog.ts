import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogPostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
};

function readFile(file: string) {
  return fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
}

/** Sorted newest-first. Returns [] until posts exist — the /writing index renders that as an empty state. */
export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));

  const posts = files.map((file) => {
    const { data } = matter(readFile(file));
    return {
      slug: file.replace(/\.mdx$/, ""),
      title: (data.title as string) ?? file,
      date: (data.date as string) ?? "",
      summary: (data.summary as string) ?? "",
      tags: (data.tags as string[]) ?? [],
    };
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostSource(slug: string): { meta: BlogPostMeta; content: string } | null {
  const file = `${slug}.mdx`;
  if (!fs.existsSync(path.join(BLOG_DIR, file))) return null;
  const raw = readFile(file);
  const { data, content } = matter(raw);
  return {
    meta: {
      slug,
      title: (data.title as string) ?? slug,
      date: (data.date as string) ?? "",
      summary: (data.summary as string) ?? "",
      tags: (data.tags as string[]) ?? [],
    },
    content,
  };
}
