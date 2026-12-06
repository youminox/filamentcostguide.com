import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import PrintCostCalculator from "@/components/PrintCostCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdSenseSlot from "@/components/AdSenseSlot";
import { JsonLd } from "@/components/Breadcrumbs";
import { CATALOG } from "@/lib/amazon";
import { CLUSTERS, getAllArticles, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "3D Print Cost Calculator & Pricing Guide for US Makers | FilamentCostGuide.com",
  description:
    "Free 3D print cost calculator for custom US makers: estimate filament grams, kWh electricity, finishing labor, failure rate, and target profit margin—plus PLA/PETG, dryer, and nozzle comparisons.",
  alternates: { canonical: `${SITE_URL}/` },
};

const HOME_FAQS = [
  {
    q: "How much should I charge for a custom 3D print in the US?",
    a: "Start by adding your true production cost: filament grams used (including supports and purge), actual printer electricity (typically 100W–160W average at ~$0.16/kWh), finishing labor minutes, machine wear ($0.25–$0.50/hr), and a 5%–15% failure buffer. Then divide by (1 - desired profit margin) so you earn a real 40%–60% margin.",
  },
  {
    q: "How do I calculate filament cost per gram?",
    a: "Divide the spool price by the spool weight in grams. A $20 1kg (1,000g) PLA spool costs $0.02 per gram ($20 / 1,000g). A 150g print uses $3.00 of filament before electricity, labor, and failure buffers.",
  },
  {
    q: "Should I include failed prints in my customer quote?",
    a: "Yes. Even dialed-in print farms experience 5%–10% scrap on PLA and 10%–15% on PETG or ABS due to warping, power flickers, or support scars. Adding a failure buffer ensures one bad 8-hour job doesn't wipe out your weekly profit.",
  },
  {
    q: "How much electricity does an FDM 3D printer actually use?",
    a: "Most desktop FDM printers draw 250W–350W only while heating the bed, then average 90W–145W during steady PLA printing (or 140W–180W for PETG). At the US average of $0.16/kWh, a 5-hour 125W print costs only ~$0.10 in electricity.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticles();
  const featuredTransactional = allArticles.filter((a) => a.type === "transactional").slice(0, 4);
  const featuredInfo = allArticles.filter((a) => a.type === "informational").slice(0, 4);

  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <main className="pt-[68px]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#0b1324] text-white">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-orange-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-3xl" />

          <div className="wrap relative py-16 sm:py-22">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-orange-300">
                US Custom 3D Printing Pricing Hub
              </span>
              <h1 className="mt-4 font-display text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
                Stop Underpricing Your{" "}
                <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                  3D Prints.
                </span>{" "}
                Quote Every Gram &amp; Minute.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Calculate true production cost from filament weight, spool price, US kWh electricity,
                finishing labor, and failed print rates—then set profitable retail or Etsy prices
                with data-backed PLA, PETG, dryer, and nozzle comparisons.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="#calculator" className="btn btn-primary shine text-sm" data-magnetic>
                  Launch Cost Calculator ↓
                </Link>
                <Link
                  href="/pricing-and-profit/"
                  className="btn border border-slate-700 bg-slate-900/70 text-white hover:border-orange-400 text-sm"
                >
                  Explore Pricing Guides
                </Link>
              </div>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { val: "$0.02/g", label: "Typical $20/kg PLA Filament Baseline" },
                { val: "$0.16/kWh", label: "US Residential Electricity Average" },
                { val: "8%–15%", label: "Recommended Failed Print Buffer" },
                { val: "45%–60%", label: "Healthy Custom Print Profit Margin" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
                >
                  <p className="font-display text-2xl font-black text-orange-400">{stat.val}</p>
                  <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Calculator */}
        <section className="wrap -mt-6 relative z-10 pb-8">
          <PrintCostCalculator />
        </section>

        <div className="wrap">
          <AdSenseSlot format="horizontal" slotId="home-below-calc" />
        </div>

        {/* 8 Semantic Silos */}
        <section className="wrap py-12" data-reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">8 Topic Silos</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Master Every Cost Lever in Your 3D Print Shop
            </h2>
            <p className="mt-2 text-slate-600">
              Deep guides and hardware comparisons organized by workshop cost category.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}/`}
                className="spot group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-orange-400 transition"
              >
                <div>
                  <span className="text-2xl">{c.icon}</span>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-slate-900 group-hover:text-orange-600 transition">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{c.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center text-xs font-bold text-orange-600">
                  Explore guides →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Amazon Workshop Gear Showcase */}
        <section className="wrap">
          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle="Top Margin-Protecting Filaments & Tools on Amazon"
            sectionSubtitle="Vetted PLA/PETG spools, filament dryers, and measurement tools used by profitable US makers."
            products={[
              CATALOG.ESUN_PLA_PLUS,
              CATALOG.SUNLU_S4_DRYER,
              CATALOG.DIGITAL_GRAM_SCALE,
            ]}
          />
        </section>

        {/* Featured Guides */}
        {(featuredTransactional.length > 0 || featuredInfo.length > 0) && (
          <section className="wrap py-10" data-reveal>
            <div className="grid gap-10 lg:grid-cols-2">
              {featuredTransactional.length > 0 && (
                <div>
                  <span className="eyebrow">Buyer&apos;s Guides &amp; Reviews</span>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                    Top Gear &amp; Filament Comparisons
                  </h2>
                  <div className="mt-5 space-y-3">
                    {featuredTransactional.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/${a.cluster}/${a.slug}/`}
                        className="block rounded-2xl border border-slate-200 bg-white p-4 hover:border-orange-400 transition"
                      >
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {a.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 line-clamp-2">{a.excerpt}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {featuredInfo.length > 0 && (
                <div>
                  <span className="eyebrow">Cost Math &amp; How-To</span>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                    Latest Pricing &amp; Overhead Guides
                  </h2>
                  <div className="mt-5 space-y-3">
                    {featuredInfo.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/${a.cluster}/${a.slug}/`}
                        className="block rounded-2xl border border-slate-200 bg-white p-4 hover:border-orange-400 transition"
                      >
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {a.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 line-clamp-2">{a.excerpt}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Home FAQs */}
        <section className="wrap py-12" data-reveal>
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10">
            <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              3D Print Pricing FAQ
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {HOME_FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-display text-base font-bold text-slate-900">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ClientEffects />
    </>
  );
}
