#!/usr/bin/env node
/**
 * Generates static public/sitemap.xml for filamentcostguide.com (413 URLs).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE_URL = "https://filamentcostguide.com";
const ART_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_PATH = path.join(ROOT, "public", "sitemap.xml");
const today = new Date().toISOString().split("T")[0];

const CLUSTERS = [
  "pricing-and-profit",
  "pla-and-petg-filaments",
  "electricity-and-overhead",
  "filament-dryers-and-storage",
  "nozzles-and-print-speed",
  "finishing-and-post-processing",
  "measurement-and-workshop-tools",
  "3d-printing-business-niches",
];

const urls = [
  { loc: `${SITE_URL}/`, lastmod: today, changefreq: "daily", priority: "1.0" },
  { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: today, changefreq: "monthly", priority: "0.6" },
  { loc: `${SITE_URL}/privacy-policy/`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  { loc: `${SITE_URL}/terms-of-service/`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  { loc: `${SITE_URL}/affiliate-disclosure/`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  { loc: `${SITE_URL}/legal-notice/`, lastmod: today, changefreq: "yearly", priority: "0.3" },
];

for (const c of CLUSTERS) {
  urls.push({
    loc: `${SITE_URL}/${c}/`,
    lastmod: today,
    changefreq: "weekly",
    priority: "0.85",
  });
}

const files = fs.readdirSync(ART_DIR).filter((f) => f.endsWith(".json")).sort();
const articles = files.map((f) => JSON.parse(fs.readFileSync(path.join(ART_DIR, f), "utf8")));
articles.sort((a, b) => a.id - b.id);

for (const a of articles) {
  urls.push({
    loc: `${SITE_URL}/${a.cluster}/${a.slug}/`,
    lastmod: a.dateModified || today,
    changefreq: "monthly",
    priority: a.type === "transactional" ? "0.9" : "0.8",
  });
}

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join("\n") +
  `\n</urlset>\n`;

fs.writeFileSync(OUT_PATH, xml, "utf8");
console.log(`Generated ${OUT_PATH} with ${urls.length} URLs.`);
