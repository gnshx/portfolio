import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/research", "/writing", "/resume", ...projects.map(({ slug }) => `/projects/${slug}`)].map(path => ({ url: siteUrl + path }));
}
