import type { MetadataRoute } from "next";
import { CLUSTERS, getAllArticles, SITE_URL } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/affiliate-disclosure/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/legal-notice/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  for (const c of CLUSTERS) {
    entries.push({
      url: `${SITE_URL}/${c.slug}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  for (const a of getAllArticles()) {
    entries.push({
      url: `${SITE_URL}/${a.cluster}/${a.slug}/`,
      lastModified: a.dateModified || now,
      changeFrequency: "monthly",
      priority: a.type === "transactional" ? 0.9 : 0.8,
    });
  }

  return entries;
}
