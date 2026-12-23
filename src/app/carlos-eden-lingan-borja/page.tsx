import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Site Owner",
  description:
    "Official publisher disclosure, 3D printing pricing mission, entrepreneurial track record, and direct contact for CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner of FilamentCostGuide.com.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) | Owner of FilamentCostGuide.com",
    description:
      "Meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder, owner, and editorial director of FilamentCostGuide.com.",
    siteName: SITE_NAME,
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/carlos-eden-lingan-borja/`,
  name: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Owner of FilamentCostGuide.com",
  inLanguage: "en-US",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Owner & Editorial Director of FilamentCostGuide.com",
    knowsAbout: [
      "3D printing unit economics and filament cost per gram",
      "Margin vs. markup pricing for Etsy and local maker quotes",
      "Batch print farm overhead, kWh wattage, and failure buffers",
      "Digital publishing and consumer brand development",
    ],
  },
};

const VENTURES = [
  {
    name: "You Minox",
    badge: "Digital Publishing & Brand",
    detail:
      "Entrepreneurial digital brand built on data-backed consumer guidance, clear specifications, and sustainable online publishing operations.",
  },
  {
    name: "Venzzio",
    badge: "Commercial Brand Venture",
    detail:
      "Product-led brand development initiative centered on disciplined market positioning, clear pricing communication, and customer value.",
  },
  {
    name: "Proflimsa",
    badge: "Established Business Venture",
    detail:
      "Real-world commercial and operational venture reflecting hands-on unit-cost discipline, supply planning, and service accountability.",
  },
];

export default function OwnerProfilePage() {
  return (
    <>
      <JsonLd data={profileSchema} />
      <Header />
      <main className="pt-[68px] bg-[#f8fafc]">
        {/* Variant 3: Crisp Technical Header Band + Inline Credential Strip */}
        <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
          <div className="wrap">
            <Breadcrumbs
              items={[
                {
                  name: "CARLOS EDEN LINGAN BORJA",
                  href: "/carlos-eden-lingan-borja/",
                },
              ]}
            />
            <div className="mt-6 max-w-4xl">
              <span className="eyebrow">Verified Publisher &amp; E-E-A-T Record</span>
              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                CARLOS EDEN LINGAN BORJA{" "}
                <span className="text-orange-600">(Charlie Lingan)</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
                Official ownership and editorial accountability disclosure for{" "}
                <strong className="text-slate-900">FilamentCostGuide.com</strong> — created, owned,
                and directed by{" "}
                <strong className="text-slate-900">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                . Published in transparent compliance with Google AdSense policies, the Amazon
                Associates Operating Agreement, and Google E-E-A-T standards.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Legal Owner &amp; Director
                  </p>
                  <p className="mt-1 font-display text-sm font-extrabold text-slate-900">
                    CARLOS EDEN LINGAN BORJA
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Domicile &amp; Focus
                  </p>
                  <p className="mt-1 font-display text-sm font-extrabold text-slate-900">
                    {LEGAL_OWNER.location} · US 3D Print Economics
                  </p>
                </div>
                <div className="rounded-2xl border border-orange-200 bg-orange-50/70 px-4 py-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                    Direct Publisher Inbox
                  </p>
                  <a
                    href="mailto:info@charlielingan.com"
                    className="mt-1 inline-block font-display text-sm font-extrabold text-slate-900 underline decoration-orange-500 underline-offset-2 hover:text-orange-600"
                  >
                    info@charlielingan.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Variant 3 Module 1: Dark Navy Brand Trajectory Credential Panel */}
        <section className="wrap pt-12">
          <div className="rounded-3xl bg-[#0b1324] p-7 sm:p-10 text-white shadow-xl border border-slate-800">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
                Entrepreneurial Credentials
              </span>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-white">
                Commercial Brands Backing FilamentCostGuide.com: You Minox, Venzzio &amp; Proflimsa
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                As a digital entrepreneur and builder of established brands,{" "}
                <strong className="text-white">Charlie Lingan</strong> brings practical margin
                accounting and hands-on commercial experience to FilamentCostGuide.com. His broader
                business trajectory spans independent brands including{" "}
                <strong className="text-white">You Minox</strong>,{" "}
                <strong className="text-white">Venzzio</strong>, and{" "}
                <strong className="text-white">Proflimsa</strong> — ventures that shaped the
                pragmatic, real-cost philosophy behind every calculator and guide on this platform.
              </p>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {VENTURES.map((venture) => (
                <div
                  key={venture.name}
                  className="rounded-2xl border border-slate-700/80 bg-[#131f37] p-5"
                >
                  <span className="inline-block rounded-full bg-orange-500/15 px-2.5 py-0.5 text-[11px] font-bold text-orange-300">
                    {venture.badge}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-white">
                    {venture.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                    {venture.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Variant 3 Module 2: Side-by-Side Ownership Governance & Niche Purpose Cards */}
        <section className="wrap py-12">
          <div className="grid gap-7 lg:grid-cols-2">
            <article className="glass-card p-7 sm:p-9">
              <span className="eyebrow">Accountability &amp; Standards</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                Legal Publisher Governance at FilamentCostGuide.com
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                <strong>FilamentCostGuide.com</strong> is wholly owned and editorially directed by{" "}
                <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>. Every
                3D print cost formula, filament spool benchmark, and workshop hardware comparison is
                published under named personal responsibility so makers, small print farms, and
                partners know exactly who oversees the editorial standards of the website.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                This site sustains its free interactive tools through Google AdSense display
                advertising and qualifying referral commissions under the Amazon Associates
                Operating Agreement. Commercial disclosures are kept explicit across our policy
                pages, and no filament vendor, nozzle manufacturer, or printer brand can purchase
                favorable placement or alter our unit-cost math.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
                <Link
                  href="/legal-notice/"
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 hover:border-orange-400 hover:text-orange-600"
                >
                  Legal Notice
                </Link>
                <Link
                  href="/affiliate-disclosure/"
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 hover:border-orange-400 hover:text-orange-600"
                >
                  Affiliate Disclosure
                </Link>
                <Link
                  href="/privacy-policy/"
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 hover:border-orange-400 hover:text-orange-600"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-of-service/"
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 hover:border-orange-400 hover:text-orange-600"
                >
                  Terms of Service
                </Link>
              </div>
            </article>

            <article className="glass-card p-7 sm:p-9">
              <span className="eyebrow">3D Printing Economics Mission</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                Why FilamentCostGuide.com Exists for US 3D Printing Margin &amp; Quote Math
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                Too many US makers price custom 3D prints by multiplying filament weight by a rough
                guess—only to discover after Etsy transaction fees, failed overnight prints, heated
                bed kWh draw, nozzle wear, and sanding labor that they worked for pennies per hour.
                FilamentCostGuide.com was created to give independent makers and print-on-demand
                workshops clear, reproducible unit economics.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                From margin vs. markup formulas and local quote strategies to PLA and PETG bulk
                spool comparisons, filament dryer energy math, and batch pricing guides, every tool
                and article on FilamentCostGuide.com is written to answer real shop-floor questions.
                Our mission is to help US 3D printing services quote confidently, avoid underpriced
                orders, and invest only in workshop gear that genuinely saves time and money.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/#calculator" className="btn btn-primary !px-5 !py-2.5 text-xs">
                  Open 3D Print Cost Calculator
                </Link>
                <Link
                  href="/pricing-and-profit/"
                  className="btn btn-dark !px-5 !py-2.5 text-xs"
                >
                  Explore Pricing &amp; Margin Guides
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Variant 3 Module 3: Official Founder Website (Single External Dofollow Link) + Direct Contact */}
        <section className="wrap pb-16">
          <div className="grid gap-7 lg:grid-cols-12">
            <div className="lg:col-span-7 glass-card p-7 sm:p-9 border-l-4 border-l-orange-500">
              <span className="eyebrow">Official Founder Reference</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                Official Founder Website Connected to FilamentCostGuide.com
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                If you want to learn more about the founder behind FilamentCostGuide.com, explore
                his broader digital publishing philosophy, or verify his active portfolio of web
                projects and brand initiatives, you can visit his official personal hub at{" "}
                <a
                  href="https://charlielingan.com"
                  target="_blank"
                  rel="noopener"
                  className="font-bold text-orange-600 underline decoration-orange-400 decoration-2 underline-offset-4 hover:text-slate-900"
                >
                  charlielingan.com
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-5 glass-card p-7 sm:p-9 bg-white">
              <span className="eyebrow">Direct Publisher Contact</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                Direct Inbox for FilamentCostGuide.com Corrections &amp; Maker Inquiries
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Have a question about our 3D print quote formulas, a suggestion for a new material
                cost breakdown, an editorial correction to report, or a commercial partnership
                inquiry? Reach CARLOS EDEN LINGAN BORJA directly via email:
              </p>
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Official Contact Address
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 inline-block font-display text-lg font-extrabold text-orange-600 underline decoration-orange-400 underline-offset-4 hover:text-slate-900"
                >
                  info@charlielingan.com
                </a>
                <p className="mt-1.5 text-xs text-slate-500">
                  Publisher: CARLOS EDEN LINGAN BORJA · {LEGAL_OWNER.location}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
