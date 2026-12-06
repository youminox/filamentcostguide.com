#!/usr/bin/env node
/**
 * Syncs all authored articles in src/content/articles/*.json to Supabase `filamentcostguide_articles`
 * via the `filamentcostguide-chat` Edge Function (`action: "sync_articles"`).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ART_DIR = path.join(ROOT, "src", "content", "articles");
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/filamentcostguide-chat";
const SYNC_KEY = "fcg-sync-2026";

const CLUSTER_NAMES = {
  "pricing-and-profit": "3D Print Pricing & Profit Margins",
  "pla-and-petg-filaments": "PLA & PETG Filament Economics",
  "electricity-and-overhead": "Electricity, Wear & Failure Costing",
  "filament-dryers-and-storage": "Filament Dryers & Moisture Control",
  "nozzles-and-print-speed": "Nozzles, Hotends & Print Throughput",
  "finishing-and-post-processing": "Finishing Labor & Post-Processing",
  "measurement-and-workshop-tools": "Scales, Watt Meters & Workshop QC",
  "3d-printing-business-niches": "Custom 3D Printing Business Niches",
};

const files = fs.readdirSync(ART_DIR).filter((f) => f.endsWith(".json")).sort();
const rows = files.map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ART_DIR, f), "utf8"));
  return {
    slug: a.slug,
    title: a.title,
    category: a.cluster,
    category_name: CLUSTER_NAMES[a.cluster] || a.cluster,
    excerpt: a.excerpt || "",
    featured_image: a.image || `/images/articles/${a.slug}.webp`,
    read_time: a.readTime || "7 min",
    search_text: `${a.primaryKeyword || ""} ${a.amazonFocus || ""} ${a.type || ""}`.trim(),
    active: true,
  };
});

let totalSynced = 0;
for (let i = 0; i < rows.length; i += 100) {
  const chunk = rows.slice(i, i + 100);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-sync-key": SYNC_KEY,
    },
    body: JSON.stringify({ action: "sync_articles", articles: chunk }),
  });
  const j = await res.json();
  if (!res.ok || !j.ok) {
    throw new Error(`Sync failed at chunk ${i}: ${JSON.stringify(j)}`);
  }
  totalSynced += j.synced || chunk.length;
  console.log(`Synced chunk ${i}-${i + chunk.length}: ${totalSynced}/${rows.length}`);
}

console.log(`All ${totalSynced} articles synced to Supabase filamentcostguide_articles.`);
