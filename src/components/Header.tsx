"use client";

import Link from "next/link";
import { useState } from "react";
import { OPEN_CHAT_EVENT } from "@/lib/client-constants";

export default function Header() {
  const [open, setOpen] = useState(false);

  const openChat = () => {
    window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, {}));
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-slate-900 no-underline">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white font-display font-black shadow-sm">
            3D
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            Filament<span className="text-orange-600">Cost</span>Guide
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700">
          <Link href="/#calculator" className="hover:text-orange-600 transition">
            Cost Calculator
          </Link>
          <Link href="/pricing-and-profit/" className="hover:text-orange-600 transition">
            Pricing Guides
          </Link>
          <Link href="/pla-and-petg-filaments/" className="hover:text-orange-600 transition">
            PLA &amp; PETG
          </Link>
          <Link href="/filament-dryers-and-storage/" className="hover:text-orange-600 transition">
            Dryers &amp; Gear
          </Link>
          <Link href="/finishing-and-post-processing/" className="hover:text-orange-600 transition">
            Finishing Labor
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={openChat}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-orange-400 hover:text-orange-600 transition cursor-pointer"
          >
            💬 Ask Pricing AI
          </button>
          <Link href="/#calculator" className="btn btn-primary shine !px-4 !py-2 text-xs" data-magnetic>
            Calculate Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-lg border border-slate-200 p-2 text-slate-700"
          aria-label="Toggle menu"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-3 text-sm font-semibold text-slate-800">
          <Link href="/#calculator" onClick={() => setOpen(false)} className="block py-1">
            3D Print Cost Calculator
          </Link>
          <Link href="/pricing-and-profit/" onClick={() => setOpen(false)} className="block py-1">
            Pricing &amp; Margins
          </Link>
          <Link href="/pla-and-petg-filaments/" onClick={() => setOpen(false)} className="block py-1">
            PLA &amp; PETG Filaments
          </Link>
          <Link href="/filament-dryers-and-storage/" onClick={() => setOpen(false)} className="block py-1">
            Filament Dryers &amp; Storage
          </Link>
          <Link href="/nozzles-and-print-speed/" onClick={() => setOpen(false)} className="block py-1">
            Nozzles &amp; Speed
          </Link>
          <Link href="/finishing-and-post-processing/" onClick={() => setOpen(false)} className="block py-1">
            Finishing &amp; Post-Processing
          </Link>
          <button
            type="button"
            onClick={openChat}
            className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-center text-xs font-bold text-white"
          >
            💬 Ask AI Pricing Advisor
          </button>
        </div>
      )}
    </header>
  );
}
