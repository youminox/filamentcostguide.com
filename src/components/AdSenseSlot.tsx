"use client";

import { useEffect } from "react";

interface AdSenseSlotProps {
  slotId?: string;
  format?: "horizontal" | "rectangle" | "in-article";
  className?: string;
}

/**
 * Reserved-height Google AdSense container to prevent Cumulative Layout Shift (CLS).
 * Set NEXT_PUBLIC_ADSENSE_CLIENT (e.g. ca-pub-XXXXXXXXXXXXXXXX) when AdSense is active.
 */
export default function AdSenseSlot({
  slotId = "default-slot",
  format = "horizontal",
  className = "",
}: AdSenseSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-1070738569472471";

  useEffect(() => {
    if (!client) return;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch {
      // ignore adblock or uninitialized adsbygoogle
    }
  }, [client]);

  const minHeightClass =
    format === "rectangle"
      ? "min-h-[250px]"
      : format === "in-article"
        ? "min-h-[120px]"
        : "min-h-[96px]";

  if (!client) {
    return (
      <div
        className={`my-6 flex items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-center text-[11px] font-medium uppercase tracking-widest text-slate-400 ${minHeightClass} ${className}`}
        aria-label="Advertisement space"
      >
        Sponsored Ad Placement ({format})
      </div>
    );
  }

  return (
    <div className={`my-6 overflow-hidden ${minHeightClass} ${className}`}>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
