import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { collections } from "@/data/collections";
import { journalPosts } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticRoutes = ["", "/about", "/collections", "/custom-couture", "/journal", "/contact"];
  return [
    ...staticRoutes.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...collections.map((c) => ({ url: `${base}/collections/${c.slug}`, lastModified: new Date() })),
    ...journalPosts
      .filter((p) => p.status === "draft")
      .map((p) => ({ url: `${base}/journal/${p.slug}`, lastModified: new Date() })),
  ];
}
