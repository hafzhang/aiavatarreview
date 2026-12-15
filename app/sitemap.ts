import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-15");
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/nora`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/emma`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/access`, lastModified, changeFrequency: "weekly", priority: 0.7 },
  ];
}
