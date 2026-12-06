"use client";

import { useMemo, useState } from "react";
import { OPEN_CHAT_EVENT } from "@/lib/client-constants";

interface MaterialPreset {
  label: string;
  spoolPrice: number;
  watts: number;
  failurePct: number;
  wearPerHour: number;
}

const PRESETS: Record<string, MaterialPreset> = {
  PLA: { label: "Standard PLA", spoolPrice: 20, watts: 120, failurePct: 6, wearPerHour: 0.3 },
  "PLA+": { label: "Tough PLA+", spoolPrice: 23, watts: 125, failurePct: 5, wearPerHour: 0.3 },
  PETG: { label: "Functional PETG", spoolPrice: 22, watts: 155, failurePct: 10, wearPerHour: 0.35 },
  ABS: { label: "ABS / ASA", spoolPrice: 26, watts: 210, failurePct: 14, wearPerHour: 0.45 },
  TPU: { label: "Flexible TPU", spoolPrice: 32, watts: 135, failurePct: 12, wearPerHour: 0.4 },
};

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export default function PrintCostCalculator() {
  const [presetKey, setPresetKey] = useState<string>("PLA+");
  const [grams, setGrams] = useState<number>(125);
  const [spoolPrice, setSpoolPrice] = useState<number>(23);
  const [spoolGrams, setSpoolGrams] = useState<number>(1000);
  const [printHours, setPrintHours] = useState<number>(4.5);
  const [avgWatts, setAvgWatts] = useState<number>(125);
  const [kwhRate, setKwhRate] = useState<number>(0.16);
  const [finishingMins, setFinishingMins] = useState<number>(15);
  const [laborRate, setLaborRate] = useState<number>(24);
  const [failurePct, setFailurePct] = useState<number>(8);
  const [wearPerHour, setWearPerHour] = useState<number>(0.3);
  const [marginPct, setMarginPct] = useState<number>(45);
  const [includeEtsyFee, setIncludeEtsyFee] = useState<boolean>(false);

  const applyPreset = (key: string) => {
    const p = PRESETS[key];
    if (!p) return;
    setPresetKey(key);
    setSpoolPrice(p.spoolPrice);
    setAvgWatts(p.watts);
    setFailurePct(p.failurePct);
    setWearPerHour(p.wearPerHour);
  };

  const results = useMemo(() => {
    const safeSpoolGrams = Math.max(100, spoolGrams || 1000);
    const filamentCost = (Math.max(0, grams) / safeSpoolGrams) * Math.max(0, spoolPrice);
    const electricityCost =
      (Math.max(0, avgWatts) / 1000) * Math.max(0, printHours) * Math.max(0, kwhRate);
    const laborCost = (Math.max(0, finishingMins) / 60) * Math.max(0, laborRate);
    const wearCost = Math.max(0, printHours) * Math.max(0, wearPerHour);

    const subtotal = filamentCost + electricityCost + laborCost + wearCost;
    const failureBuffer = subtotal * (Math.max(0, failurePct) / 100);
    const totalProductionCost = subtotal + failureBuffer;

    const clampedMargin = Math.min(85, Math.max(5, marginPct));
    const baseSellingPrice = totalProductionCost / (1 - clampedMargin / 100);
    const etsyFeeMultiplier = includeEtsyFee ? 0.105 : 0; // ~10.5% Etsy transaction + payment + listing
    const suggestedPrice = baseSellingPrice / (1 - etsyFeeMultiplier);
    const marketplaceFees = suggestedPrice - baseSellingPrice;
    const netProfit = baseSellingPrice - totalProductionCost;

    return {
      filamentCost,
      electricityCost,
      laborCost,
      wearCost,
      failureBuffer,
      totalProductionCost,
      suggestedPrice,
      marketplaceFees,
      netProfit,
      costPerGram: grams > 0 ? totalProductionCost / grams : 0,
    };
  }, [
    grams,
    spoolPrice,
    spoolGrams,
    printHours,
    avgWatts,
    kwhRate,
    finishingMins,
    laborRate,
    failurePct,
    wearPerHour,
    marginPct,
    includeEtsyFee,
  ]);

  const askAiWithNumbers = () => {
    const prompt = `Review my 3D print quote: ${grams}g ${presetKey} ($${spoolPrice}/${spoolGrams}g), ${printHours}h at ${avgWatts}W ($${kwhRate}/kWh), ${finishingMins}m finishing at $${laborRate}/hr, ${failurePct}% failure rate, ${marginPct}% margin. My calculated cost is ${usd(results.totalProductionCost)} and suggested price is ${usd(results.suggestedPrice)}. Is this competitive for the US market?`;
    window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
  };

  return (
    <div
      id="calculator"
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.2)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="eyebrow">Live US Maker Quote Engine</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            3D Print Cost &amp; Selling Price Calculator
          </h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Material presets">
          {Object.keys(PRESETS).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                presetKey === key
                  ? "bg-orange-500 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[1.25fr_0.95fr]">
        {/* Inputs */}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Filament Used (grams)
            </span>
            <input
              type="number"
              min={1}
              step={1}
              value={grams}
              onChange={(e) => setGrams(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
            />
            <span className="mt-1 block text-[11px] text-slate-500">Include supports &amp; purge tower</span>
          </label>

          <label className="block rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Spool Price (USD) / Weight (g)
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <input
                type="number"
                min={1}
                step={0.5}
                value={spoolPrice}
                onChange={(e) => setSpoolPrice(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
                aria-label="Spool price in USD"
              />
              <input
                type="number"
                min={100}
                step={50}
                value={spoolGrams}
                onChange={(e) => setSpoolGrams(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
                aria-label="Spool weight in grams"
              />
            </div>
            <span className="mt-1 block text-[11px] text-slate-500">Standard US spool = 1000g</span>
          </label>

          <label className="block rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Print Time (Hours)
            </span>
            <input
              type="number"
              min={0.1}
              step={0.25}
              value={printHours}
              onChange={(e) => setPrintHours(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
            />
            <span className="mt-1 block text-[11px] text-slate-500">Machine wear: {usd(wearPerHour)}/hr</span>
          </label>

          <label className="block rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Power (Watts) &amp; US Rate ($/kWh)
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <input
                type="number"
                min={10}
                step={5}
                value={avgWatts}
                onChange={(e) => setAvgWatts(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
                aria-label="Average watts"
              />
              <input
                type="number"
                min={0.01}
                step={0.01}
                value={kwhRate}
                onChange={(e) => setKwhRate(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
                aria-label="Electricity rate per kWh"
              />
            </div>
            <span className="mt-1 block text-[11px] text-slate-500">US avg residential rate: $0.16/kWh</span>
          </label>

          <label className="block rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Finishing Labor (Mins) &amp; Rate ($/hr)
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <input
                type="number"
                min={0}
                step={1}
                value={finishingMins}
                onChange={(e) => setFinishingMins(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
                aria-label="Finishing labor minutes"
              />
              <input
                type="number"
                min={0}
                step={1}
                value={laborRate}
                onChange={(e) => setLaborRate(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
                aria-label="Hourly labor rate"
              />
            </div>
            <span className="mt-1 block text-[11px] text-slate-500">Support removal, deburring, sanding</span>
          </label>

          <label className="block rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Failure Buffer (%) &amp; Machine Wear ($/hr)
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <input
                type="number"
                min={0}
                max={60}
                step={1}
                value={failurePct}
                onChange={(e) => setFailurePct(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
                aria-label="Failed print percentage"
              />
              <input
                type="number"
                min={0}
                step={0.05}
                value={wearPerHour}
                onChange={(e) => setWearPerHour(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-display text-lg font-bold text-slate-900"
                aria-label="Machine wear per hour"
              />
            </div>
            <span className="mt-1 block text-[11px] text-slate-500">Covers failed prints, nozzles &amp; belts</span>
          </label>

          <div className="sm:col-span-2 rounded-2xl border border-orange-200 bg-orange-50/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-900">
                Desired Profit Margin: {marginPct}%
              </span>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeEtsyFee}
                  onChange={(e) => setIncludeEtsyFee(e.target.checked)}
                  className="h-4 w-4 accent-orange-600"
                />
                Add ~10.5% Etsy / Marketplace Fee Buffer
              </label>
            </div>
            <input
              type="range"
              min={10}
              max={80}
              step={1}
              value={marginPct}
              onChange={(e) => setMarginPct(Number(e.target.value))}
              className="mt-3 w-full accent-orange-600 cursor-pointer"
              aria-label="Desired profit margin percentage"
            />
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#0b1324] p-6 text-white shadow-xl">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
              Suggested Customer Price
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl">
                {usd(results.suggestedPrice)}
              </span>
              <span className="text-xs font-semibold text-emerald-400">
                +{usd(results.netProfit)} Net Profit
              </span>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Filament ({grams}g)</span>
                <span className="font-semibold text-white">{usd(results.filamentCost)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Electricity ({printHours}h @ {avgWatts}W)</span>
                <span className="font-semibold text-white">{usd(results.electricityCost)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Finishing Labor ({finishingMins} min)</span>
                <span className="font-semibold text-white">{usd(results.laborCost)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Printer &amp; Nozzle Wear</span>
                <span className="font-semibold text-white">{usd(results.wearCost)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Failed Print Buffer ({failurePct}%)</span>
                <span className="font-semibold text-amber-300">{usd(results.failureBuffer)}</span>
              </div>
              {includeEtsyFee && (
                <div className="flex justify-between text-slate-300">
                  <span>Marketplace Fee Buffer (~10.5%)</span>
                  <span className="font-semibold text-cyan-300">{usd(results.marketplaceFees)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-800 pt-3 text-base font-bold">
                <span>Total Production Cost</span>
                <span className="text-orange-400">{usd(results.totalProductionCost)}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={askAiWithNumbers}
              className="btn btn-cyan w-full text-sm cursor-pointer"
            >
              🤖 Audit This Quote with AI Advisor
            </button>
            <p className="text-center text-[11px] text-slate-400">
              True all-in cost per gram: {usd(results.costPerGram)}/g
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
