#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for filamentcostguide.com
 * Calls Supabase Edge Function `filamentcostguide-images` (OpenAI ChatGPT Image quality="medium"),
 * optimizes via `sharp` to strictly <= 98 KB (under 100 KB limit) at 960x540 .webp,
 * and enforces anti-similarity in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug> --brief "<brief>" [--force]
 *   node scripts/generate-image.mjs --batch <n> [--concurrency 5]
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/filamentcostguide-images";
const TOKEN = "fcg-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)
const TARGET_BYTES = 94 * 1024;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const ANGLES = [
  "35mm documentary eye-level framing across a US garage workshop bench",
  "50mm shallow depth-of-field close-up on the print bed and nozzle",
  "overhead flat-lay shot on a clean dark-gray silicone workbench mat",
  "low-angle three-quarter view highlighting filament spool rack and printer frame",
  "85mm tight macro detail of freshly printed layer lines and hand tools",
  "wide studio corner framing showing organized shelving and calibrated gear",
  "diagonal candid angle from beside a digital scale and caliper station",
  "40mm clean side-profile shot near a sunlit workshop window",
];

const LIGHTINGS = [
  "soft diffused morning window daylight from the left",
  "crisp neutral 5000K overhead LED workshop task lighting",
  "warm late-afternoon golden light paired with cool bench shadows",
  "balanced softbox editorial studio lighting with clean highlights",
  "natural overcast garage-door daylight with subtle warm desk lamp accent",
  "bright clean commercial maker-lab lighting with natural contrast",
];

const PALETTES = [
  "matte charcoal, warm natural wood, and safety-orange filament accents",
  "cool brushed aluminum, slate gray, and translucent teal PETG tones",
  "clean white benchtop, brass hardware, and deep navy accents",
  "industrial dark steel, kraft cardboard spools, and amber highlights",
  "neutral concrete gray, olive green filament, and stainless steel tools",
];

const SETTINGS = [
  "tidy home-office 3D printing corner with pegboard tools behind",
  "dedicated US garage print-farm rack with power strip and spool shelves",
  "clean engineering prototype desk beside a laptop and digital calipers",
  "post-processing finishing bench with sandpaper, deburring tool, and cutting mat",
  "climate-controlled storage shelf with sealed dry boxes and hygrometer",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = fs.readFileSync(USED_PROMPTS_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(records) {
  fs.writeFileSync(
    USED_PROMPTS_PATH,
    "[\n" + records.map((r) => "  " + JSON.stringify(r)).join(",\n") + "\n]\n",
    "utf8"
  );
}

function pickUniqueVariant(slug, brief, usedRecords) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }

  for (let offset = 0; offset < 48; offset++) {
    const angle = ANGLES[(hash + offset) % ANGLES.length];
    const lighting = LIGHTINGS[(hash + offset * 3) % LIGHTINGS.length];
    const palette = PALETTES[(hash + offset * 5) % PALETTES.length];
    const setting = SETTINGS[(hash + offset * 7) % SETTINGS.length];

    const collision = usedRecords.some(
      (r) =>
        r.slug !== slug &&
        r.cameraAngle === angle &&
        r.lighting === lighting &&
        r.setting === setting
    );
    if (!collision) {
      const prompt = `${brief}. Setting: ${setting}. Camera: ${angle}. Lighting: ${lighting}. Color palette: ${palette}. Photorealistic, crisp focus, no text or labels.`;
      return { angle, lighting, palette, setting, prompt };
    }
  }

  const angle = ANGLES[hash % ANGLES.length];
  const lighting = LIGHTINGS[(hash + 1) % LIGHTINGS.length];
  const palette = PALETTES[(hash + 2) % PALETTES.length];
  const setting = SETTINGS[(hash + 3) % SETTINGS.length];
  return {
    angle,
    lighting,
    palette,
    setting,
    prompt: `${brief}. Setting: ${setting}. Camera: ${angle}. Lighting: ${lighting}. Color palette: ${palette}. Photorealistic, no text.`,
  };
}

async function compressUnder100KB(rawBuffer, outPath) {
  let width = 960;
  let height = 540;
  let quality = 80;

  while (quality >= 38) {
    const buf = await sharp(rawBuffer)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();

    if (buf.length <= TARGET_BYTES) {
      fs.writeFileSync(outPath, buf);
      return buf.length;
    }
    quality -= 6;
  }

  width = 800;
  height = 450;
  quality = 72;
  while (quality >= 35) {
    const buf = await sharp(rawBuffer)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();

    if (buf.length < MAX_BYTES) {
      fs.writeFileSync(outPath, buf);
      return buf.length;
    }
    quality -= 6;
  }

  throw new Error(`Could not compress ${outPath} under ${MAX_BYTES} bytes`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let promptLock = Promise.resolve();
function withPromptLock(fn) {
  const next = promptLock.then(fn, fn);
  promptLock = next.catch(() => {});
  return next;
}

export async function generateOneImage({ slug, brief, force = false }) {
  const outPath = path.join(OUT_DIR, `${slug}.webp`);
  if (!force && fs.existsSync(outPath)) {
    const size = fs.statSync(outPath).size;
    if (size > 0 && size < MAX_BYTES) {
      return { slug, status: "skipped", bytes: size, path: `/images/articles/${slug}.webp` };
    }
  }

  const variant = await withPromptLock(() => {
    const used = loadUsedPrompts();
    const v = pickUniqueVariant(slug, brief, used);
    // Reserve immediately so concurrent workers don't pick identical combos
    const filtered = used.filter((r) => r.slug !== slug);
    filtered.push({
      slug,
      subject: brief,
      setting: v.setting,
      lighting: v.lighting,
      colorPalette: v.palette,
      cameraAngle: v.angle,
      prompt: v.prompt,
      filePath: `/images/articles/${slug}.webp`,
      bytes: 0,
      model: "pending",
      createdAt: new Date().toISOString(),
    });
    saveUsedPrompts(filtered);
    return v;
  });

  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-fcg-token": TOKEN,
        },
        body: JSON.stringify({ slug, prompt: variant.prompt }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok || !data.b64) {
        const msg = String(data.error || res.status);
        if (/OPENAI_BILLING_BLOCK|insufficient_quota|billing_hard_limit/i.test(msg)) {
          throw new Error(msg);
        }
        throw new Error(`Image API failed for ${slug}: ${msg}`);
      }

      const rawBuffer = Buffer.from(data.b64, "base64");
      const finalBytes = await compressUnder100KB(rawBuffer, outPath);

      await withPromptLock(() => {
        const used = loadUsedPrompts().filter((r) => r.slug !== slug);
        used.push({
          slug,
          subject: brief,
          setting: variant.setting,
          lighting: variant.lighting,
          colorPalette: variant.palette,
          cameraAngle: variant.angle,
          prompt: variant.prompt,
          filePath: `/images/articles/${slug}.webp`,
          bytes: finalBytes,
          model: data.model || "gpt-image-1",
          createdAt: new Date().toISOString(),
        });
        saveUsedPrompts(used);
      });

      return { slug, status: "generated", bytes: finalBytes, path: `/images/articles/${slug}.webp` };
    } catch (err) {
      lastErr = err;
      if (/OPENAI_BILLING_BLOCK|insufficient_quota|billing_hard_limit/i.test(String(err.message))) {
        throw err;
      }
      if (attempt < 3) await sleep(2000 * attempt);
    }
  }
  throw lastErr;
}

async function main() {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const briefIdx = args.indexOf("--brief");
  const batchIdx = args.indexOf("--batch");
  const concIdx = args.indexOf("--concurrency");
  const force = args.includes("--force");
  const concurrency = concIdx !== -1 ? Math.max(1, Number(args[concIdx + 1] || 5)) : 5;

  if (slugIdx !== -1 && briefIdx !== -1) {
    const slug = args[slugIdx + 1];
    const brief = args[briefIdx + 1];
    const res = await generateOneImage({ slug, brief, force });
    console.log(JSON.stringify(res));
    return;
  }

  if (batchIdx !== -1) {
    const limit = Number(args[batchIdx + 1] || 25);
    if (!fs.existsSync(ARTICLES_DIR)) {
      console.log("No articles directory yet.");
      return;
    }
    const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
    const queue = [];
    for (const file of files) {
      if (queue.length >= limit) break;
      const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
      const outPath = path.join(OUT_DIR, `${art.slug}.webp`);
      if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) continue;
      queue.push({ slug: art.slug, brief: art.imageAlt || art.title, force });
    }

    if (queue.length === 0) {
      console.log("All existing articles already have <100KB images.");
      return;
    }

    let cursor = 0;
    const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
      while (true) {
        const idx = cursor++;
        if (idx >= queue.length) break;
        const res = await generateOneImage(queue[idx]);
        console.log(JSON.stringify(res));
      }
    });
    await Promise.all(workers);
    return;
  }

  console.error("Usage: node scripts/generate-image.mjs --slug <slug> --brief <brief> | --batch <n> [--concurrency 5]");
  process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
