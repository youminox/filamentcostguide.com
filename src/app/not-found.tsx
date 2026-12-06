import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
        <span className="eyebrow">404 — Page Not Found</span>
        <h1 className="mt-3 font-display text-4xl font-black text-slate-900 sm:text-5xl">
          This Print Job Didn&apos;t Stick to the Bed
        </h1>
        <p className="mt-3 max-w-md text-slate-600">
          The guide you&apos;re looking for may have moved. Jump back to the 3D Print Cost Calculator or
          browse our pricing silos.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary text-sm">
            Go to Cost Calculator
          </Link>
          <Link href="/pricing-and-profit/" className="btn btn-dark text-sm">
            Browse Pricing Guides
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
