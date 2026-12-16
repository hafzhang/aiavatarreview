import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.testedISO);
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/emma`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/nora`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${site.url}/emma-vs-nora`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: `${site.url}/emma-ai`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/nora-ai`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    {
      url: `${site.url}/nuance-labs-access`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${site.url}/who-owns-nuance-labs`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/author/haf-zhang`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
