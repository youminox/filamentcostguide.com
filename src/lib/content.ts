import fs from "node:fs";
import path from "node:path";
import { SITE_URL, SITE_NAME, LEGAL_OWNER } from "./client-constants";

export { SITE_URL, SITE_NAME, LEGAL_OWNER };

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accent: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "pricing-and-profit",
    name: "3D Print Pricing & Profit Margins",
    shortName: "Pricing & Margins",
    description:
      "Formulas, margin vs. markup math, Etsy and local quote strategies, and batch pricing guides for US 3D printing services.",
    icon: "💵",
    accent: "#0ea5e9",
  },
  {
    slug: "pla-and-petg-filaments",
    name: "PLA & PETG Filament Economics",
    shortName: "PLA & PETG",
    description:
      "Cost-per-gram comparisons, bulk spool savings, brand consistency reviews, and material selection for profitable custom prints.",
    icon: "🧵",
    accent: "#22c55e",
  },
  {
    slug: "electricity-and-overhead",
    name: "Electricity, Wear & Failure Costing",
    shortName: "Power & Overhead",
    description:
      "Real printer wattage, US kWh electricity calculations, scrap/failure buffers, and machine depreciation math.",
    icon: "⚡",
    accent: "#f59e0b",
  },
  {
    slug: "filament-dryers-and-storage",
    name: "Filament Dryers & Moisture Control",
    shortName: "Dryers & Storage",
    description:
      "How moisture ruins margins, drying energy math, vacuum storage systems, and multi-spool dryer reviews.",
    icon: "🌡️",
    accent: "#06b6d4",
  },
  {
    slug: "nozzles-and-print-speed",
    name: "Nozzles, Hotends & Print Throughput",
    shortName: "Nozzles & Speed",
    description:
      "0.4mm vs 0.6mm cycle time savings, hardened steel vs brass wear cost, and high-flow nozzle buyer's guides.",
    icon: "🔩",
    accent: "#8b5cf6",
  },
  {
    slug: "finishing-and-post-processing",
    name: "Finishing Labor & Post-Processing",
    shortName: "Finishing Labor",
    description:
      "Estimating sanding, deburring, priming, painting, and heat-set insert labor time so custom orders stay profitable.",
    icon: "🛠️",
    accent: "#ec4899",
  },
  {
    slug: "measurement-and-workshop-tools",
    name: "Scales, Watt Meters & Workshop QC",
    shortName: "Workshop Tools",
    description:
      "Precision gram scales, kWh power monitors, digital calipers, PEI plates, and enclosures that protect margins.",
    icon: "⚖️",
    accent: "#14b8a6",
  },
  {
    slug: "3d-printing-business-niches",
    name: "Custom 3D Printing Business Niches",
    shortName: "Business Niches",
    description:
      "Real-world cost breakdowns and gear recommendations for cosplay props, tabletop minis, functional brackets, signage, and B2B prototypes.",
    icon: "🏭",
    accent: "#f97316",
  },
];

export function getCluster(slug: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.slug === slug);
}

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string; tone?: "info" | "tip" | "warn" }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { type: "steps"; items: { name: string; text: string }[] };

export interface TransactionalProductPick {
  name: string;
  badge: string;
  bestFor: string;
  priceTier: string;
  specs: string;
  pros: string[];
  cons: string[];
  costImpactNote: string;
  amazonKey: string;
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface Article {
  id: number;
  slug: string;
  cluster: string;
  type: "informational" | "transactional";
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  excerpt: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  image: string;
  imageAlt: string;
  amazonFocus: string;
  targetTransactionalSlug: string;
  relatedSlugs: string[];
  blocks: Block[];
  transactionalPicks?: TransactionalProductPick[];
  buyersGuidePoints?: string[];
  faqs: ArticleFaq[];
}

export interface SeoPlanItem {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  uniqueVisualBrief: string;
  status: "pending" | "completed";
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let _cachedArticles: Article[] | null = null;

export function getAllArticles(): Article[] {
  if (_cachedArticles) return _cachedArticles;
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();
  const list: Article[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      const parsed = JSON.parse(raw) as Article;
      if (parsed && parsed.slug && parsed.cluster) {
        list.push(parsed);
      }
    } catch {
      // skip malformed files
    }
  }
  list.sort((a, b) => a.id - b.id);
  _cachedArticles = list;
  return list;
}

export function getArticle(cluster: string, slug: string): Article | undefined {
  return getAllArticles().find((a) => a.cluster === cluster && a.slug === slug);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

export function getArticlesInCluster(cluster: string): Article[] {
  return getAllArticles().filter((a) => a.cluster === cluster);
}

export function absoluteUrl(relPath: string): string {
  if (relPath.startsWith("http")) return relPath;
  const clean = relPath.startsWith("/") ? relPath : `/${relPath}`;
  return `${SITE_URL}${clean}`;
}

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  founder: { "@id": `${SITE_URL}/#owner` },
  contactPoint: {
    "@type": "ContactPoint",
    email: LEGAL_OWNER.email,
    contactType: "customer support",
    areaServed: "US",
    availableLanguage: "English",
  },
};

export const ownerLd = {
  "@type": "Person",
  "@id": `${SITE_URL}/#owner`,
  name: "Carlos Eden Lingan Borja",
  alternateName: "Charlie Lingan",
  email: LEGAL_OWNER.email,
  url: `${SITE_URL}/carlos-eden-lingan-borja/`,
  sameAs: ["https://charlielingan.com"],
  homeLocation: {
    "@type": "Place",
    name: LEGAL_OWNER.location,
  },
};
