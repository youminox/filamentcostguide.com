#!/usr/bin/env node
/**
 * Validates data/seo-plan.json against all SEO & anti-cannibalization rules:
 * - Exact counts: 100 transactional + 300 informational = 400 total
 * - Zero duplicate slugs, zero duplicate primaryKeywords, zero duplicate titles
 * - Strict funnel separation (no "best ..." in informational titles)
 * - Every targetTransactionalSlug resolves to an existing transactional entry
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const transactional = plan.filter((x) => x.type === "transactional");
const informational = plan.filter((x) => x.type === "informational");

if (transactional.length !== 100) {
  errors.push(`Expected 100 transactional items, found ${transactional.length}`);
}
if (informational.length !== 300) {
  errors.push(`Expected 300 informational items, found ${informational.length}`);
}
if (plan.length !== 400) {
  errors.push(`Expected 400 total items, found ${plan.length}`);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const txSlugs = new Set(transactional.map((x) => x.slug));

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const tt = item.title.toLowerCase().trim();
  if (titles.has(tt)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(tt);

  if (item.type === "informational") {
    if (/^best\b/i.test(item.title) || /\bbest\s+[a-z0-9\s]+\s+to\s+buy\b/i.test(item.title)) {
      errors.push(`Informational title has commercial 'Best...' phrasing: ${item.title}`);
    }
    if (!txSlugs.has(item.targetTransactionalSlug)) {
      errors.push(
        `Missing targetTransactionalSlug '${item.targetTransactionalSlug}' on informational '${item.slug}'`
      );
    }
  }
}

if (errors.length > 0) {
  console.error("SEO PLAN VALIDATION FAILED:\n" + errors.join("\n"));
  process.exit(1);
}

console.log(
  `SEO PLAN VALIDATED OK: ${plan.length} total (${transactional.length} transactional, ${informational.length} informational), 0 duplicates, 0 cannibalization.`
);
