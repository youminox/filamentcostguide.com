#!/usr/bin/env node
/**
 * Syncs data/seo-plan.json status ("completed" vs "pending") from src/content/articles/*.json
 * and verifies that every completed article has a .webp image strictly < 100 KB (102,400 bytes).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ART_DIR = path.join(ROOT, "src", "content", "articles");
const IMG_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_BYTES = 100 * 1024;

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const existingSlugs = new Set(
  fs.existsSync(ART_DIR)
    ? fs
        .readdirSync(ART_DIR)
        .filter((f) => f.endsWith(".json"))
        .map((f) => f.replace(/\.json$/, ""))
    : []
);

let completed = 0;
let pending = 0;
const imgWarnings = [];

for (const item of plan) {
  if (existingSlugs.has(item.slug)) {
    item.status = "completed";
    completed++;
    const imgPath = path.join(IMG_DIR, `${item.slug}.webp`);
    if (!fs.existsSync(imgPath)) {
      imgWarnings.push(`Missing image: ${item.slug}.webp`);
    } else {
      const sz = fs.statSync(imgPath).size;
      if (sz >= MAX_BYTES || sz === 0) {
        imgWarnings.push(`Invalid image size (${sz} bytes): ${item.slug}.webp`);
      }
    }
  } else {
    item.status = "pending";
    pending++;
  }
}

const lines = plan.map((item) => "  " + JSON.stringify(item));
fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");

console.log(`Synced seo-plan.json: ${completed} completed, ${pending} pending.`);
if (imgWarnings.length > 0) {
  console.warn(`Image warnings (${imgWarnings.length}):\n` + imgWarnings.slice(0, 10).join("\n"));
  process.exitCode = 1;
}
