import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal Notice and owner contact details for ${LEGAL_OWNER.domain}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <>
      <Header />
      <main className="wrap pt-28 pb-16">
        <div className="mx-auto max-w-3xl prose prose-slate">
          <h1>Legal Notice &amp; Contact</h1>
          <p>
            In compliance with applicable transparency obligations, the ownership and contact
            details for <strong>{LEGAL_OWNER.domain}</strong> are listed below:
          </p>
          <ul>
            <li>
              <strong>Domain:</strong> {LEGAL_OWNER.domain}
            </li>
            <li>
              <strong>Owner / Publisher:</strong> {LEGAL_OWNER.name}
            </li>
            <li>
              <strong>Domicile:</strong> {LEGAL_OWNER.location}
            </li>
            <li>
              <strong>Contact Email:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>
            </li>
          </ul>
          <h2>Editorial &amp; Advertising Independence</h2>
          <p>
            {LEGAL_OWNER.domain} is an independent educational resource for 3D printing pricing,
            filament economics, and workshop gear comparisons. Revenue is generated via Google
            AdSense display advertising and Amazon Associates affiliate commissions.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
