export const AMAZON_TAG_US = "filamentcostguide-20";
export const AMAZON_TAG_ES = "filamentcostguide-21";

export type AmazonStoreRegion = "US" | "ES";

export type AmazonCategoryType =
  | "filament"
  | "dryer"
  | "nozzle"
  | "finishing"
  | "measurement"
  | "hardware";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: AmazonCategoryType;
  priceTier: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas (US): amazon.com with tag=filamentcostguide-20
 * - Spain & Europe (ES): amazon.es with tag=filamentcostguide-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or US/Americas.
 * Defaults to US ("filamentcostguide-20") for SSR and US-based traffic.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }

    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  ESUN_PLA_PLUS: {
    id: "esun-pla-plus",
    badge: "#1 Workhorse PLA+",
    title: "eSUN PLA+ 1.75mm Filament (1kg Spool)",
    subtitle: "High-toughness PLA+ with tight ±0.03mm tolerance for consistent paid client parts.",
    features: [
      "Low warp and crisp overhangs that cut reprint scrap rates",
      "Consistent diameter keeps extrusion flow predictable across 1kg spools",
      "Wide color availability for Etsy and custom local orders",
    ],
    categoryType: "filament",
    priceTier: "$$ (~$19–$23/kg)",
    queryUS: "eSUN PLA+ 1.75mm 3D Printer Filament 1kg",
    queryES: "eSUN PLA+ filamento 1.75mm 1kg",
    ctaLabel: "Check Price on Amazon",
  },
  OVERTURE_PLA: {
    id: "overture-pla",
    badge: "Best Budget Bulk PLA",
    title: "OVERTURE PLA 1.75mm Filament (1kg Cardboard Spool)",
    subtitle: "Reliable everyday PLA with included build surface grid and clog-free winding.",
    features: [
      "Low cost per gram ideal for high-volume functional and decorative prints",
      "Recyclable cardboard spool compatible with AMS-style rollers",
      "Clean matte-satin surface finish with minimal stringing",
    ],
    categoryType: "filament",
    priceTier: "$ (~$16–$20/kg)",
    queryUS: "OVERTURE PLA 1.75mm 3D Printer Filament 1kg",
    queryES: "OVERTURE PLA filamento 1.75mm 1kg",
    ctaLabel: "Check Price on Amazon",
  },
  POLYMAKER_POLYTERRA_PLA: {
    id: "polymaker-polyterra-pla",
    badge: "Best Matte Finish PLA",
    title: "Polymaker PolyTerra Matte PLA 1.75mm (1kg Spool)",
    subtitle: "Ultra-matte layer-hiding finish that reduces sanding and priming labor on client prints.",
    features: [
      "Matte texture hides 0.20mm layer lines out of the box",
      "Easy support removal cuts post-processing labor minutes",
      "Plant-based bioplastic blend with low odor",
    ],
    categoryType: "filament",
    priceTier: "$$ (~$20–$24/kg)",
    queryUS: "Polymaker PolyTerra PLA 1.75mm Matte 1kg",
    queryES: "Polymaker PolyTerra PLA mate 1.75mm 1kg",
    ctaLabel: "Check Price on Amazon",
  },
  ELEGOO_RAPID_PLA_PLUS: {
    id: "elegoo-rapid-pla-plus",
    badge: "High-Speed Print Farm PLA",
    title: "ELEGOO Rapid PLA+ 1.75mm Filament (High-Speed 1kg / 4-Pack)",
    subtitle: "Formulated for 300–600mm/s printers to slash machine hours per paid order.",
    features: [
      "High melt flow keeps layer adhesion strong at high volumetric speeds",
      "Bulk multi-packs lower filament cost per gram for print farms",
      "Vacuum-sealed with desiccant for immediate printing",
    ],
    categoryType: "filament",
    priceTier: "$ (~$14–$18/kg)",
    queryUS: "ELEGOO Rapid PLA+ 1.75mm 3D Printer Filament",
    queryES: "ELEGOO Rapid PLA+ filamento 1.75mm",
    ctaLabel: "Check Price on Amazon",
  },
  OVERTURE_PETG: {
    id: "overture-petg",
    badge: "Top Functional PETG",
    title: "OVERTURE PETG 1.75mm Filament (1kg Spool)",
    subtitle: "Impact-resistant, higher-temp PETG for mechanical brackets, clips, and enclosures.",
    features: [
      "Higher glass transition (~80C) prevents warping inside hot cars or enclosures",
      "Strong layer bonding for load-bearing custom parts",
      "Predictable pricing for quoting functional B2B prototypes",
    ],
    categoryType: "filament",
    priceTier: "$$ (~$18–$22/kg)",
    queryUS: "OVERTURE PETG 1.75mm 3D Printer Filament 1kg",
    queryES: "OVERTURE PETG filamento 1.75mm 1kg",
    ctaLabel: "Check Price on Amazon",
  },
  POLYMAKER_POLYLITE_PETG: {
    id: "polymaker-polylite-petg",
    badge: "Pro-Grade PETG",
    title: "Polymaker PolyLite PETG 1.75mm Filament (1kg Spool)",
    subtitle: "Low-stringing optical clarity and repeatable tolerances for commercial client parts.",
    features: [
      "Balanced viscosity reduces blobs and zits on outer walls",
      "Consistent batch-to-batch color matching for repeat orders",
      "Jam-free winding tested for overnight unattended runs",
    ],
    categoryType: "filament",
    priceTier: "$$ (~$22–$26/kg)",
    queryUS: "Polymaker PolyLite PETG 1.75mm 1kg",
    queryES: "Polymaker PolyLite PETG filamento 1.75mm",
    ctaLabel: "Check Price on Amazon",
  },
  SUNLU_PETG_BULK: {
    id: "sunlu-petg-bulk",
    badge: "Best Value PETG Multi-Pack",
    title: "SUNLU PETG 1.75mm Filament (1kg / Bulk Spool)",
    subtitle: "Cost-effective PETG option for batch production runs where margin per gram matters.",
    features: [
      "Low cost per kg boosts net profit on high-gram functional prints",
      "Good bed adhesion on textured PEI sheets",
      "Neatly wound spools minimize mid-print tangles",
    ],
    categoryType: "filament",
    priceTier: "$ (~$14–$18/kg)",
    queryUS: "SUNLU PETG 1.75mm 3D Printer Filament 1kg",
    queryES: "SUNLU PETG filamento 1.75mm 1kg",
    ctaLabel: "Check Price on Amazon",
  },
  SUNLU_S4_DRYER: {
    id: "sunlu-s4-dryer",
    badge: "Best 4-Spool Farm Dryer",
    title: "SUNLU FilaDryer S4 (4-Spool Filament Dryer Box)",
    subtitle: "Dries up to 4 spools at 70C with dual PTC heaters to prevent moisture-related scrap.",
    features: [
      "Holds four 1kg spools simultaneously with 8 PTFE feed ports",
      "Auto-humidity control keeps PETG/TPU dry between batch runs",
      "Pays for itself by preventing ruined multi-hour prints",
    ],
    categoryType: "dryer",
    priceTier: "$$$ (~$120–$140)",
    queryUS: "SUNLU S4 4 spool filament dryer",
    queryES: "SUNLU S4 secador filamento 4 bobinas",
    ctaLabel: "Check Price on Amazon",
  },
  SUNLU_S2_DRYER: {
    id: "sunlu-s2-dryer",
    badge: "Best Single-Spool Dryer",
    title: "SUNLU FilaDryer S2 (360° Surround Heating)",
    subtitle: "Compact single-spool filament dryer with touchscreen timer for PETG, PLA, and TPU.",
    features: [
      "Top & bottom heating elements dry spools evenly up to 70C",
      "Real-time relative humidity display for predictable print quality",
      "Feeds directly into your printer during long jobs",
    ],
    categoryType: "dryer",
    priceTier: "$$ (~$50–$65)",
    queryUS: "SUNLU FilaDryer S2 filament dryer",
    queryES: "SUNLU S2 secador filamento 3D",
    ctaLabel: "Check Price on Amazon",
  },
  FIXDRY_NT1_DRYER: {
    id: "fixdry-nt1-dryer",
    badge: "Dual-Spool High-Temp Dryer",
    title: "FIXDRY Dual-Spool Filament Dryer Box",
    subtitle: "2-spool dryer with built-in fan circulation for PETG, Nylon, and ASA.",
    features: [
      "Dries two 1kg spools or one 2kg/3kg bulk spool",
      "Internal fan prevents hot spots and speeds moisture removal",
      "Ideal for dual-extruder or two-printer side setups",
    ],
    categoryType: "dryer",
    priceTier: "$$ (~$70–$90)",
    queryUS: "FIXDRY filament dryer dual spool",
    queryES: "FIXDRY secador filamento doble bobina",
    ctaLabel: "Check Price on Amazon",
  },
  VACUUM_STORAGE_KIT: {
    id: "vacuum-storage-kit",
    badge: "Low-Cost Moisture Protection",
    title: "3D Filament Vacuum Storage Bags + Electric Pump & Hygrometers",
    subtitle: "Keep opened PLA and PETG spools bone-dry on the shelf without running heaters 24/7.",
    features: [
      "Reusable heavy-duty bags with color-changing desiccant packs",
      "Mini hygrometers let you verify <20% RH before starting a job",
      "Zero ongoing electricity cost once spools are sealed",
    ],
    categoryType: "dryer",
    priceTier: "$ (~$20–$30)",
    queryUS: "3D printer filament vacuum storage bags electric pump",
    queryES: "bolsas vacio filamento 3D bomba electrica",
    ctaLabel: "Check Price on Amazon",
  },
  HARDENED_NOZZLE_KIT: {
    id: "hardened-nozzle-kit",
    badge: "Long-Life Nozzle Kit",
    title: "Hardened Steel Nozzle Assortment (0.2 / 0.4 / 0.6 / 0.8mm)",
    subtitle: "Cut nozzle wear cost and switch to 0.6mm for faster paid structural prints.",
    features: [
      "Abrasion-resistant hardened steel handles matte, glow, and CF filaments",
      "0.6mm nozzle can cut print time by 30–45% on functional parts",
      "Includes storage case and cleaning needles",
    ],
    categoryType: "nozzle",
    priceTier: "$ (~$12–$20)",
    queryUS: "hardened steel 3d printer nozzle kit 0.4 0.6 0.8mm",
    queryES: "boquillas acero endurecido impresora 3D kit",
    ctaLabel: "Check Price on Amazon",
  },
  HIGH_FLOW_CHT_NOZZLE: {
    id: "high-flow-cht-nozzle",
    badge: "Max Throughput Nozzle",
    title: "High-Flow Brass / CHT-Style 0.4mm & 0.6mm Nozzles",
    subtitle: "Boosts volumetric melt rate so you deliver more billable prints per printer day.",
    features: [
      "Split-channel geometry increases filament heat transfer",
      "Higher print speeds without under-extrusion or matte weak layers",
      "Directly lowers machine-hour overhead per part",
    ],
    categoryType: "nozzle",
    priceTier: "$$ (~$20–$35)",
    queryUS: "high flow CHT 3d printer nozzle 0.4mm 0.6mm",
    queryES: "boquilla alto flujo CHT impresora 3D",
    ctaLabel: "Check Price on Amazon",
  },
  DEBURRING_TOOL_KIT: {
    id: "deburring-tool-kit",
    badge: "Labor-Saving Essential",
    title: "3D Print Deburring Tool + 10 Extra Rotary Blades",
    subtitle: "Removes brims and elephant's foot in seconds instead of minutes of knife scraping.",
    features: [
      "360° swivel HSS blade follows curves and holes cleanly",
      "Slashes post-processing labor cost on batch orders",
      "Safer and cleaner edge finish than hobby knives",
    ],
    categoryType: "finishing",
    priceTier: "$ (~$9–$14)",
    queryUS: "deburring tool 3d printing extra blades",
    queryES: "herramienta desbarbado impresion 3D cuchillas",
    ctaLabel: "Check Price on Amazon",
  },
  FLUSH_CUTTER_FINISHING_SET: {
    id: "flush-cutter-finishing-set",
    badge: "Complete Cleanup Kit",
    title: "Precision Flush Cutters, Tweezers & Needle File Finishing Set",
    subtitle: "Clean tree supports, stringing, and tight tolerances rapidly for client-ready parts.",
    features: [
      "Micro-flush cutters trim support scars close to the surface",
      "Needle files and scraper reach tight internal slots",
      "Reduces finishing time per unit on complex models",
    ],
    categoryType: "finishing",
    priceTier: "$ (~$15–$25)",
    queryUS: "3d print finishing tool kit flush cutters files",
    queryES: "kit herramientas acabado impresion 3D alicates",
    ctaLabel: "Check Price on Amazon",
  },
  HEAT_SET_INSERT_KIT: {
    id: "heat-set-insert-kit",
    badge: "Pro Assembly Hardware",
    title: "Brass Heat-Set Threaded Inserts (M2–M5) + Soldering Tip Kit",
    subtitle: "Add durable metal threads to custom PETG/PLA parts and command higher B2B pricing.",
    features: [
      "300+ knurled brass inserts in common metric sizes",
      "Dedicated press-in soldering tips prevent melting surrounding walls",
      "Turns hobby prints into commercial-grade enclosures",
    ],
    categoryType: "finishing",
    priceTier: "$ (~$16–$26)",
    queryUS: "brass heat set threaded inserts kit 3d printing tips",
    queryES: "insertos roscados laton impresion 3D kit",
    ctaLabel: "Check Price on Amazon",
  },
  SANDING_FILLER_PRIMER_KIT: {
    id: "sanding-filler-primer-kit",
    badge: "Cosplay & Prop Finishing",
    title: "Wet/Dry Sandpaper Assortment (120–3000 Grit) + Sanding Sponges",
    subtitle: "Smooth PLA layer lines quickly for painted props, helmets, and display models.",
    features: [
      "Full grit progression from coarse support leveling to gloss prep",
      "Flexible foam sponges conform to curved cosplay geometry",
      "Wet-sanding prevents PLA heat softening and clogging",
    ],
    categoryType: "finishing",
    priceTier: "$ (~$12–$18)",
    queryUS: "wet dry sandpaper assortment 120 to 3000 grit sponges",
    queryES: "lijas agua seco 120 3000 esponjas lijado",
    ctaLabel: "Check Price on Amazon",
  },
  DIGITAL_GRAM_SCALE: {
    id: "digital-gram-scale",
    badge: "Accurate Gram Costing",
    title: "Digital Precision Gram Scale (0.1g Resolution, 5kg Capacity)",
    subtitle: "Weigh finished prints, failed scraps, and remaining spools to eliminate pricing guesswork.",
    features: [
      "0.1g precision tracks exact filament + purge + support waste",
      "5kg capacity weighs full 1kg/2kg spools and large cosplay parts",
      "Stainless steel platform with tare function",
    ],
    categoryType: "measurement",
    priceTier: "$ (~$13–$20)",
    queryUS: "digital gram scale 0.1g 5kg stainless steel",
    queryES: "bascula digital precision 0.1g 5kg",
    ctaLabel: "Check Price on Amazon",
  },
  KILL_A_WATT_METER: {
    id: "kill-a-watt-meter",
    badge: "Real kWh Electricity Meter",
    title: "P3 Kill A Watt / Digital Electricity Usage Monitor",
    subtitle: "Measure actual kWh consumed per print job so your electricity pricing is data-backed.",
    features: [
      "Logs cumulative kWh across multi-hour PLA and PETG prints",
      "Shows real steady-state wattage vs heated-bed warm-up spikes",
      "Essential for multi-printer print farm overhead audits",
    ],
    categoryType: "measurement",
    priceTier: "$ (~$20–$32)",
    queryUS: "P3 Kill A Watt electricity usage monitor",
    queryES: "medidor consumo electrico enchufe kWh",
    ctaLabel: "Check Price on Amazon",
  },
  DIGITAL_CALIPER: {
    id: "digital-caliper",
    badge: "QC & Custom Reverse Engineering",
    title: "Stainless Steel Digital Caliper (6-Inch / 150mm, 0.01mm)",
    subtitle: "Verify dimensional tolerances before shipping paid client parts and avoid costly reprints.",
    features: [
      "Instant mm / inch conversion for US engineering clients",
      "Inside, outside, depth, and step measurement jaws",
      "Catches flow/shrinkage drift before batch runs fail",
    ],
    categoryType: "measurement",
    priceTier: "$$ (~$22–$35)",
    queryUS: "stainless steel digital caliper 6 inch 0.01mm",
    queryES: "calibre pie de rey digital acero inoxidable",
    ctaLabel: "Check Price on Amazon",
  },
  PEI_BUILD_PLATE: {
    id: "pei-build-plate",
    badge: "Zero-Failure Bed Adhesion",
    title: "Double-Sided Textured & Smooth PEI Magnetic Spring Steel Sheet",
    subtitle: "Eliminate first-layer warping and pop finished prints off in seconds.",
    features: [
      "Textured side hides bottom layer lines on commercial parts",
      "Smooth side delivers mirror finishes for logos and signage",
      "Cuts failed first-layer scrap rate dramatically",
    ],
    categoryType: "hardware",
    priceTier: "$$ (~$22–$34)",
    queryUS: "double sided textured smooth PEI magnetic build plate",
    queryES: "placa PEI magnetica texturizada lisa impresora 3D",
    ctaLabel: "Check Price on Amazon",
  },
  PRINTER_ENCLOSURE: {
    id: "printer-enclosure",
    badge: "Draft & Warp Protection",
    title: "Fire-Retardant 3D Printer Enclosure Tent (Temperature Stabilizer)",
    subtitle: "Stabilizes ambient temperature to cut PETG/ABS warping and lowers heated-bed power draw.",
    features: [
      "Reduces heat loss so the heated bed cycles less often",
      "Blocks cold room drafts that cause costly corner lifting",
      "Helps contain fumes and workshop noise",
    ],
    categoryType: "hardware",
    priceTier: "$$ (~$40–$65)",
    queryUS: "3d printer enclosure tent fireproof dustproof",
    queryES: "carcasa cerramiento impresora 3D ignifuga",
    ctaLabel: "Check Price on Amazon",
  },
};

export function getAmazonProductsForTopic(
  cluster: string,
  focusText = ""
): [AmazonProductRecommendation, AmazonProductRecommendation, AmazonProductRecommendation] {
  const f = `${cluster} ${focusText}`.toLowerCase();

  if (f.includes("dryer") || f.includes("moisture") || f.includes("humidity") || f.includes("storage") || f.includes("desiccant")) {
    return [CATALOG.SUNLU_S4_DRYER, CATALOG.SUNLU_S2_DRYER, CATALOG.VACUUM_STORAGE_KIT];
  }
  if (f.includes("nozzle") || f.includes("hotend") || f.includes("speed") || f.includes("flow") || f.includes("0.6") || f.includes("0.8")) {
    return [CATALOG.HARDENED_NOZZLE_KIT, CATALOG.HIGH_FLOW_CHT_NOZZLE, CATALOG.ESUN_PLA_PLUS];
  }
  if (f.includes("sand") || f.includes("paint") || f.includes("primer") || f.includes("cosplay") || f.includes("insert") || f.includes("deburr") || f.includes("finish") || f.includes("post-process") || f.includes("support")) {
    return [CATALOG.DEBURRING_TOOL_KIT, CATALOG.FLUSH_CUTTER_FINISHING_SET, CATALOG.HEAT_SET_INSERT_KIT];
  }
  if (f.includes("electric") || f.includes("watt") || f.includes("kwh") || f.includes("power") || f.includes("energy") || f.includes("enclosure")) {
    return [CATALOG.KILL_A_WATT_METER, CATALOG.PRINTER_ENCLOSURE, CATALOG.PEI_BUILD_PLATE];
  }
  if (f.includes("scale") || f.includes("caliper") || f.includes("gram") || f.includes("weigh") || f.includes("measure") || f.includes("tolerance")) {
    return [CATALOG.DIGITAL_GRAM_SCALE, CATALOG.DIGITAL_CALIPER, CATALOG.KILL_A_WATT_METER];
  }
  if (f.includes("petg")) {
    return [CATALOG.OVERTURE_PETG, CATALOG.POLYMAKER_POLYLITE_PETG, CATALOG.SUNLU_S2_DRYER];
  }
  if (f.includes("pla") || f.includes("matte") || f.includes("spool") || f.includes("bulk")) {
    return [CATALOG.ESUN_PLA_PLUS, CATALOG.POLYMAKER_POLYTERRA_PLA, CATALOG.ELEGOO_RAPID_PLA_PLUS];
  }
  // Default for pricing-and-profit & business-niches
  return [CATALOG.DIGITAL_GRAM_SCALE, CATALOG.ESUN_PLA_PLUS, CATALOG.DEBURRING_TOOL_KIT];
}
