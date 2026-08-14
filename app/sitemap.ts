import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/experience",
    "/skills",
    "/projects",
    "/writing",
    "/credentials",
    "/resume",
    "/contact",
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
    ...getAllPosts().map((p) => ({ url: `${site.url}/writing/${p.slug}` })),
  ];
}
