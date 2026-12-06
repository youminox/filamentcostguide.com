import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ReadingProgress from "./ReadingProgress";
import ClientEffects from "./ClientEffects";
import ArticleBody, { slugifyHeading } from "./ArticleBody";
import AmazonAffiliateBox from "./AmazonAffiliateBox";
import TransactionalComparison from "./TransactionalComparison";
import AdSenseSlot from "./AdSenseSlot";
import { getAmazonProductsForTopic } from "@/lib/amazon";
import {
  absoluteUrl,
  getArticleBySlug,
  getArticlesInCluster,
  getCluster,
  SITE_URL,
  type Article,
} from "@/lib/content";

export default function ArticleLayout({ article }: { article: Article }) {
  const cluster = getCluster(article.cluster);
  const url = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  const h2s = article.blocks.filter((b) => b.type === "h2") as { type: "h2"; text: string }[];
  const steps = article.blocks.find((b) => b.type === "steps") as
    | { type: "steps"; items: { name: string; text: string }[] }
    | undefined;

  const amazonProducts = getAmazonProductsForTopic(article.cluster, article.amazonFocus);

  const targetPillar =
    article.targetTransactionalSlug && article.targetTransactionalSlug !== article.slug
      ? getArticleBySlug(article.targetTransactionalSlug)
      : undefined;

  const clusterPeers = getArticlesInCluster(article.cluster)
    .filter((a) => a.slug !== article.slug && a.slug !== article.targetTransactionalSlug)
    .slice(0, 3);

  const relatedArticles = article.relatedSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is Article => Boolean(a && a.slug !== article.slug))
    .slice(0, 3);

  const displayRelated = relatedArticles.length > 0 ? relatedArticles : clusterPeers;

  const crumbs = [
    { name: cluster?.name || article.cluster, href: `/${article.cluster}/` },
    { name: article.title, href: `/${article.cluster}/${article.slug}/` },
  ];

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: article.title,
      description: article.metaDescription,
      image: absoluteUrl(article.image),
      inLanguage: "en-US",
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      author: { "@id": `${SITE_URL}/#owner` },
      publisher: { "@id": `${SITE_URL}/#org` },
      mainEntityOfPage: url,
    },
  ];

  if (article.faqs && article.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: article.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  if (steps) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: article.title,
      image: absoluteUrl(article.image),
      step: steps.items.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  if (article.type === "transactional" && article.transactionalPicks?.length) {
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#itemlist`,
      name: article.title,
      numberOfItems: article.transactionalPicks.length,
      itemListElement: article.transactionalPicks.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Product",
          name: p.name,
          description: `${p.bestFor} — ${p.specs}`,
        },
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <Header />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />
      <main className="pt-[68px]">
        {/* Hero Header */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200/70">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="wrap relative py-10">
            <Breadcrumbs items={crumbs} />
            <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.15fr_0.95fr]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/${article.cluster}/`} className="eyebrow hover:underline">
                    {cluster?.icon} {cluster?.shortName || article.cluster}
                  </Link>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    {article.type === "transactional" ? "Buyer's Guide & Comparison" : "Pricing & Cost Guide"}
                  </span>
                </div>

                <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] text-slate-900 sm:text-4xl lg:text-5xl">
                  {article.title}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {article.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                  <span>Updated {article.dateModified}</span>
                  <span>· {article.readTime} read</span>
                  <Link href="/#calculator" className="font-bold text-orange-600 hover:underline">
                    Open 3D Print Cost Calculator →
                  </Link>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  width={960}
                  height={540}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main Content + Sidebar */}
        <section className="wrap py-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <article className="min-w-0">
              <AdSenseSlot format="horizontal" slotId="article-top" />

              {article.type === "transactional" && article.transactionalPicks && (
                <TransactionalComparison
                  picks={article.transactionalPicks}
                  buyersGuidePoints={article.buyersGuidePoints}
                  articleSlug={article.slug}
                />
              )}

              <ArticleBody blocks={article.blocks} />

              <AmazonAffiliateBox
                variant="inline"
                sectionTitle="Recommended Workshop Gear"
                sectionSubtitle="Verified Amazon options matched to this guide."
                products={amazonProducts}
                articleSlug={article.slug}
              />

              <AdSenseSlot format="in-article" slotId="article-mid" />

              {article.faqs && article.faqs.length > 0 && (
                <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-extrabold text-slate-900">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-5 space-y-4">
                    {article.faqs.map((faq) => (
                      <div key={faq.q} className="rounded-2xl border border-slate-200 bg-white p-4">
                        <h3 className="font-display text-base font-bold text-slate-900">{faq.q}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Interlinking to Cluster Pillar + Peers */}
              {(targetPillar || displayRelated.length > 0) && (
                <section className="mt-12 border-t border-slate-200 pt-8">
                  <h2 className="font-display text-2xl font-extrabold text-slate-900">
                    Continue Reading in {cluster?.shortName}
                  </h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {targetPillar && (
                      <Link
                        href={`/${targetPillar.cluster}/${targetPillar.slug}/`}
                        className="rounded-2xl border-2 border-orange-300 bg-orange-50/60 p-5 hover:border-orange-500 transition"
                      >
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-700">
                          Recommended Buyer&apos;s Guide
                        </span>
                        <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                          {targetPillar.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                          {targetPillar.excerpt}
                        </p>
                      </Link>
                    )}

                    {displayRelated.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/${rel.cluster}/${rel.slug}/`}
                        className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-orange-300 transition"
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          {rel.type === "transactional" ? "Gear Comparison" : "Cost Guide"}
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                          {rel.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{rel.excerpt}</p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </article>

            {/* Sticky Sidebar */}
            <aside className="space-y-6">
              {h2s.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    On This Page
                  </p>
                  <ul className="mt-3 space-y-2 text-xs font-medium text-slate-700">
                    {h2s.map((h) => (
                      <li key={h.text}>
                        <a
                          href={`#${slugifyHeading(h.text)}`}
                          className="hover:text-orange-600 transition"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl bg-[#0b1324] p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Quote Your Next Order
                </p>
                <h3 className="mt-1.5 font-display text-lg font-extrabold">
                  Free 3D Print Cost Calculator
                </h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  Factor filament grams, kWh electricity, finishing labor, and failed prints in
                  seconds.
                </p>
                <Link href="/#calculator" className="mt-4 btn btn-primary shine w-full !py-2.5 text-xs">
                  Launch Calculator
                </Link>
              </div>

              <AdSenseSlot format="rectangle" slotId="article-sidebar" />
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
