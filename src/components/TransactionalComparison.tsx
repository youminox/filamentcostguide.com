"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  CATALOG,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { trackClick } from "@/lib/client-constants";
import type { TransactionalProductPick } from "@/lib/content";

interface TransactionalComparisonProps {
  picks: TransactionalProductPick[];
  buyersGuidePoints?: string[];
  articleSlug: string;
}

export default function TransactionalComparison({
  picks,
  buyersGuidePoints,
  articleSlug,
}: TransactionalComparisonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  if (!picks || picks.length === 0) return null;

  return (
    <div className="my-10 space-y-10">
      {/* Region Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
        <p className="text-xs font-semibold text-slate-600">
          Verified Amazon availability &amp; workshop cost-impact comparison ({storeName})
        </p>
        <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700">
          <span>Store:</span>
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
              region === "US" ? "bg-orange-500 text-white" : ""
            }`}
          >
            🇺🇸 US (amazon.com)
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
              region === "ES" ? "bg-orange-500 text-white" : ""
            }`}
          >
            🇪🇸 ES (amazon.es)
          </button>
        </div>
      </div>

      {/* High-Conversion Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#0b1324] text-xs uppercase tracking-wider text-slate-200">
            <tr>
              <th className="px-4 py-3.5">Pick &amp; Product</th>
              <th className="px-4 py-3.5">Best For</th>
              <th className="px-4 py-3.5">Key Specs</th>
              <th className="px-4 py-3.5">Price Tier</th>
              <th className="px-4 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {picks.map((pick) => {
              const catalogItem = CATALOG[pick.amazonKey] || CATALOG.ESUN_PLA_PLUS;
              const url = buildAmazonUrl(catalogItem, region);
              return (
                <tr key={pick.name} className="hover:bg-orange-50/40 transition">
                  <td className="px-4 py-4">
                    <span className="inline-block rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-orange-800">
                      {pick.badge}
                    </span>
                    <p className="mt-1 font-display font-bold text-slate-900">{pick.name}</p>
                  </td>
                  <td className="px-4 py-4 text-slate-700">{pick.bestFor}</td>
                  <td className="px-4 py-4 text-xs text-slate-600">{pick.specs}</td>
                  <td className="px-4 py-4 font-semibold text-slate-800">{pick.priceTier}</td>
                  <td className="px-4 py-4 text-right">
                    <a
                      href={url}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      onClick={() =>
                        trackClick("transactional-table", {
                          article_slug: articleSlug,
                          article_title: pick.name,
                          category: "amazon",
                          target_url: url,
                        })
                      }
                      className="inline-flex items-center justify-center rounded-full bg-orange-500 px-4 py-2 text-xs font-bold text-white hover:bg-orange-600 transition whitespace-nowrap"
                    >
                      Check Price →
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detailed Product Cards with Pros, Cons & Cost Impact */}
      <div className="space-y-6">
        {picks.map((pick, idx) => {
          const catalogItem = CATALOG[pick.amazonKey] || CATALOG.ESUN_PLA_PLUS;
          const url = buildAmazonUrl(catalogItem, region);
          return (
            <div
              key={pick.name}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="eyebrow">
                    #{idx + 1} · {pick.badge}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
                    {pick.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    <strong>Best for:</strong> {pick.bestFor} · <strong>Specs:</strong> {pick.specs}
                  </p>
                </div>
                <a
                  href={url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  onClick={() =>
                    trackClick("transactional-card", {
                      article_slug: articleSlug,
                      article_title: pick.name,
                      category: "amazon",
                      target_url: url,
                    })
                  }
                  className="btn btn-primary shine !px-5 !py-2.5 text-xs"
                >
                  Check Price on {storeName}
                </a>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-emerald-50/70 p-4 border border-emerald-200/70">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                    Pros
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-emerald-950">
                    {pick.pros.map((pro) => (
                      <li key={pro} className="flex items-start gap-2">
                        <span className="font-bold text-emerald-600">✓</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-rose-50/70 p-4 border border-rose-200/70">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-rose-900">
                    Cons
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-rose-950">
                    {pick.cons.map((con) => (
                      <li key={con} className="flex items-start gap-2">
                        <span className="font-bold text-rose-600">−</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700 border border-slate-200">
                <strong className="text-slate-900">Margin &amp; Cost Impact:</strong>{" "}
                {pick.costImpactNote}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Buyer's Guide */}
      {buyersGuidePoints && buyersGuidePoints.length > 0 && (
        <div className="rounded-3xl border border-cyan-200 bg-cyan-50/50 p-6">
          <h3 className="font-display text-xl font-extrabold text-slate-900">
            Quick Buyer&apos;s Guide: How to Choose for Your Print Shop
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {buyersGuidePoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <span className="mt-0.5 text-cyan-700 font-bold">→</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
