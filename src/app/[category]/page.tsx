import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdSenseSlot from "@/components/AdSenseSlot";
import ClientEffects from "@/components/ClientEffects";
import { getAmazonProductsForTopic } from "@/lib/amazon";
import { CLUSTERS, getArticlesInCluster, getCluster, SITE_URL } from "@/lib/content";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cluster = getCluster(category);
  if (!cluster) return {};
  return {
    title: `${cluster.name} | Guides & Comparisons`,
    description: cluster.description,
    alternates: { canonical: `${SITE_URL}/${cluster.slug}/` },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cluster = getCluster(category);
  if (!cluster) notFound();

  const articles = getArticlesInCluster(cluster.slug);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");
  const amazonProducts = getAmazonProductsForTopic(cluster.slug);

  return (
    <>
      <Header />
      <main className="pt-[68px]">
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white py-12">
          <div className="wrap">
            <Breadcrumbs items={[{ name: cluster.name, href: `/${cluster.slug}/` }]} />
            <span className="mt-4 inline-block eyebrow">
              {cluster.icon} {cluster.shortName}
            </span>
            <h1 className="mt-3 font-display text-3xl font-black text-slate-900 sm:text-5xl">
              {cluster.name}
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
              {cluster.description}
            </p>
          </div>
        </section>

        <section className="wrap py-10">
          <AdSenseSlot format="horizontal" slotId="cluster-top" />

          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle={`Best ${cluster.shortName} Picks on Amazon`}
            sectionSubtitle="Top-rated gear and materials matched to this topic."
            products={amazonProducts}
          />

          {transactional.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Gear Reviews &amp; Buyer&apos;s Guides ({transactional.length})
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {transactional.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/${a.cluster}/${a.slug}/`}
                    className="spot rounded-2xl border-2 border-orange-200 bg-orange-50/30 p-5 hover:border-orange-500 transition"
                  >
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-700">
                      Buyer&apos;s Guide
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">{a.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {informational.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Cost Guides, Formulas &amp; Tutorials ({informational.length})
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {informational.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/${a.cluster}/${a.slug}/`}
                    className="spot rounded-2xl border border-slate-200 bg-white p-5 hover:border-orange-400 transition"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {a.readTime} read
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">{a.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
