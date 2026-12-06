"use client";

import { useEffect, useState } from "react";
import {
  AmazonProductRecommendation,
  AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";
import { trackClick } from "@/lib/client-constants";

interface AmazonAffiliateBoxProps {
  variant: "inline" | "showcase";
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  articleSlug?: string;
}

function CategoryIcon({ type }: { type: AmazonProductRecommendation["categoryType"] }) {
  const base =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-700 border border-orange-300/70";
  if (type === "dryer") return <div className={base}>🌡️</div>;
  if (type === "nozzle") return <div className={base}>🔩</div>;
  if (type === "finishing") return <div className={base}>🛠️</div>;
  if (type === "measurement") return <div className={base}>⚖️</div>;
  if (type === "hardware") return <div className={base}>🖨️</div>;
  return <div className={base}>🧵</div>;
}

export default function AmazonAffiliateBox({
  variant,
  sectionTitle,
  sectionSubtitle,
  products,
  articleSlug,
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const primary = products[0];
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  if (variant === "inline") {
    const url = buildAmazonUrl(primary, region);
    return (
      <aside
        aria-label="Recommended 3D Printing Gear on Amazon"
        className="my-8 rounded-2xl border-2 border-orange-300/90 bg-gradient-to-br from-orange-50/90 via-white to-amber-50/70 p-5 sm:p-6 shadow-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center rounded-full bg-orange-500/15 px-3 py-1 text-xs font-extrabold text-orange-900 border border-orange-300">
            {primary.badge}
          </span>
          <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
            <span>Store:</span>
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "US" ? "bg-orange-500 text-white font-extrabold" : "hover:text-slate-900"
              }`}
              title="Amazon USA (filamentcostguide-20)"
            >
              🇺🇸 US
            </button>
            <button
              type="button"
              onClick={() => setRegion("ES")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "ES" ? "bg-orange-500 text-white font-extrabold" : "hover:text-slate-900"
              }`}
              title="Amazon Spain (filamentcostguide-21)"
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <CategoryIcon type={primary.categoryType} />
            <div>
              <h3 className="font-display text-lg font-extrabold text-slate-900 leading-snug">
                {primary.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{primary.subtitle}</p>
              <ul className="mt-2.5 space-y-1 text-xs text-slate-700">
                {primary.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <span className="text-orange-600 font-bold">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="shrink-0">
            <a
              href={url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              onClick={() =>
                trackClick("amazon-inline", {
                  article_slug: articleSlug || primary.id,
                  article_title: primary.title,
                  category: "amazon",
                  target_url: url,
                })
              }
              className="btn btn-primary shine !px-5 !py-3 text-sm w-full sm:w-auto"
            >
              {primary.ctaLabel} ({storeName})
            </a>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <section
      aria-label={sectionTitle}
      className="my-10 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="eyebrow">Workshop Gear Picks</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">{sectionTitle}</h2>
          <p className="mt-1 text-sm text-slate-600">{sectionSubtitle}</p>
        </div>
        <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700">
          <span>Amazon Store:</span>
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
              region === "US" ? "bg-orange-500 text-white" : ""
            }`}
          >
            🇺🇸 US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
              region === "ES" ? "bg-orange-500 text-white" : ""
            }`}
          >
            🇪🇸 ES
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {products.map((prod) => {
          const url = buildAmazonUrl(prod, region);
          return (
            <div
              key={prod.id}
              className="spot flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-orange-800 border border-orange-200">
                    {prod.badge}
                  </span>
                  <span className="text-xs font-bold text-slate-500">{prod.priceTier}</span>
                </div>
                <div className="mt-3 flex items-start gap-3">
                  <CategoryIcon type={prod.categoryType} />
                  <h3 className="font-display text-base font-extrabold text-slate-900 leading-snug">
                    {prod.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{prod.subtitle}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                  {prod.features.map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <span className="text-orange-600 font-bold">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={url}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                onClick={() =>
                  trackClick("amazon-showcase", {
                    article_slug: articleSlug || prod.id,
                    article_title: prod.title,
                    category: "amazon",
                    target_url: url,
                  })
                }
                className="mt-5 btn btn-dark shine w-full !py-2.5 text-xs"
              >
                {prod.ctaLabel} on {storeName}
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
