import type { Metadata } from "next";

export const site = {
  name: "AI Avatar Review",
  url: "https://aiavatarreview.com",
  title: "AI Avatar Review — First-hand notes on Nuance Labs' Emma & Nora",
  description:
    "Independent, first-hand notes on Emma and Nora, the real-time talking avatars built by Nuance Labs in Seattle. Real conversation quotes, personalities, how they differ, and where to try them.",
  updated: "December 2026",
  // Verification date used across every page that documents an unconfirmed fact.
  verified: "December 15, 2026",
  testedISO: "2026-12-15",
};

export const author = {
  name: "Haf Zhang",
  path: "/author/haf-zhang",
  role: "Editor, AI Avatar Review",
  profile: "https://github.com/hafzhang",
};

export const links = {
  emma: "https://emma.nuancelabs.ai",
  app: "https://app.nuancelabs.ai",
  platform: "https://platform.nuancelabs.ai",
};

export const nav = [
  { href: "/emma", label: "Emma" },
  { href: "/nora", label: "Nora" },
  { href: "/emma-vs-nora", label: "Emma vs Nora" },
  { href: "/nuance-labs-access", label: "Access" },
];

/**
 * Builds per-page metadata. `title` is injected as an absolute value and reused
 * verbatim for twitter:title / og:title, so the three always match in source.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "article",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "article" | "website" | "profile";
}): Metadata {
  const images = image ? [image] : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images } : {}),
    },
  };
}
