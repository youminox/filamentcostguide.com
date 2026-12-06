import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${LEGAL_OWNER.domain}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="wrap pt-28 pb-16">
        <div className="mx-auto max-w-3xl prose prose-slate">
          <h1>Privacy Policy</h1>
          <p>
            This Privacy Policy describes how <strong>{LEGAL_OWNER.domain}</strong>, owned and
            operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
            <strong>{LEGAL_OWNER.location}</strong> (contact email:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>), collects, uses, and
            protects information when you visit our website.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            Our interactive 3D Print Cost Calculator runs locally in your browser without requiring
            account registration. If you use our optional AI 3D Print Pricing Chat widget, your
            chat messages and an anonymous browser visitor identifier are stored securely to
            provide responses and improve answer quality.
          </p>

          <h2>2. Google AdSense &amp; Cookies</h2>
          <p>
            {LEGAL_OWNER.domain} uses Google AdSense to display advertisements. Third-party
            vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits
            to this website or other websites. Users may opt out of personalized advertising by
            visiting Google&apos;s Ads Settings.
          </p>

          <h2>3. Affiliate Links &amp; Analytics</h2>
          <p>
            Outbound clicks to Amazon.com and Amazon.es may set affiliate referral cookies managed by
            Amazon Associates so qualifying purchases are attributed to {LEGAL_OWNER.domain}.
          </p>

          <h2>4. Contact &amp; Data Requests</h2>
          <p>
            For any privacy questions or data deletion requests, contact{" "}
            <strong>{LEGAL_OWNER.name}</strong> at{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
