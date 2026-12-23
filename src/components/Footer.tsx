import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_NAME } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-[#0b1324] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-white no-underline">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 font-display text-sm font-black text-white">
                3D
              </span>
              <span className="font-display text-lg font-extrabold">{SITE_NAME}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Independent US 3D print pricing calculator, material economics guides, and hardware
              comparisons for custom makers, Etsy shops, and print farms.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              As an Amazon Associate I earn from qualifying purchases.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Pricing &amp; Material Silos
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="text-slate-400 hover:text-orange-400 transition">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Hardware &amp; Workshop
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="text-slate-400 hover:text-orange-400 transition">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Legal &amp; Ownership
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="text-slate-400 hover:text-orange-400 transition">
                  Site Owner &amp; Publisher
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="text-slate-400 hover:text-orange-400 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="text-slate-400 hover:text-orange-400 transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="text-slate-400 hover:text-orange-400 transition">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="text-slate-400 hover:text-orange-400 transition">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-slate-200">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-orange-400 underline decoration-orange-400/50 underline-offset-2 hover:text-white"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              .
            </p>
            <p className="text-slate-500">
              © {new Date().getFullYear()} {LEGAL_OWNER.domain} · {LEGAL_OWNER.location}.
            </p>
          </div>
          <p>
            Contact:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-slate-300 hover:text-orange-400">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
