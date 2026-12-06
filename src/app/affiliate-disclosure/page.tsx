import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Amazon Associates Affiliate Disclosure for ${LEGAL_OWNER.domain}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <>
      <Header />
      <main className="wrap pt-28 pb-16">
        <div className="mx-auto max-w-3xl prose prose-slate">
          <h1>Amazon Affiliate Disclosure</h1>
          <p>
            <strong>As an Amazon Associate I earn from qualifying purchases.</strong>
          </p>
          <p>
            <strong>{LEGAL_OWNER.domain}</strong>, owned and operated by{" "}
            <strong>{LEGAL_OWNER.name}</strong> (domiciled in {LEGAL_OWNER.location}; contact:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>), is a participant in the
            Amazon Services LLC Associates Program and Amazon EU Associates Programme, affiliate
            advertising programs designed to provide a means for sites to earn advertising fees by
            advertising and linking to <strong>amazon.com</strong> and <strong>amazon.es</strong>.
          </p>
          <p>
            When you click an Amazon product recommendation on {LEGAL_OWNER.domain} and make a
            purchase, we may receive a small commission at no additional cost to you. Our editorial
            evaluations of PLA and PETG filaments, filament dryers, nozzles, and workshop tools are
            focused on real-world cost efficiency and print reliability.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
