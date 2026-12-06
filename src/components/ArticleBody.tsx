import type { Block } from "@/lib/content";

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:font-extrabold prose-a:text-orange-600 prose-strong:text-slate-900">
      {blocks.map((b, idx) => {
        if (b.type === "h2") {
          return (
            <h2 key={idx} id={slugifyHeading(b.text)} className="mt-10 scroll-mt-24 text-2xl sm:text-3xl">
              {b.text}
            </h2>
          );
        }
        if (b.type === "h3") {
          return (
            <h3 key={idx} id={slugifyHeading(b.text)} className="mt-7 scroll-mt-24 text-xl">
              {b.text}
            </h3>
          );
        }
        if (b.type === "p") {
          return (
            <p key={idx} className="leading-relaxed text-slate-700">
              {b.text}
            </p>
          );
        }
        if (b.type === "ul") {
          return (
            <ul key={idx} className="my-4 space-y-1.5 text-slate-700">
              {b.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (b.type === "ol") {
          return (
            <ol key={idx} className="my-4 space-y-1.5 text-slate-700">
              {b.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          );
        }
        if (b.type === "callout") {
          const toneClasses =
            b.tone === "warn"
              ? "border-amber-300 bg-amber-50/80 text-amber-950"
              : b.tone === "tip"
                ? "border-emerald-300 bg-emerald-50/80 text-emerald-950"
                : "border-cyan-300 bg-cyan-50/80 text-cyan-950";
          return (
            <div key={idx} className={`not-prose my-6 rounded-2xl border p-5 ${toneClasses}`}>
              <p className="font-display text-sm font-extrabold uppercase tracking-wider">{b.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed">{b.text}</p>
            </div>
          );
        }
        if (b.type === "table") {
          return (
            <div key={idx} className="not-prose my-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              {b.caption && (
                <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                  {b.caption}
                </div>
              )}
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-xs uppercase tracking-wider text-slate-200">
                  <tr>
                    {b.headers.map((h) => (
                      <th key={h} className="px-4 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {b.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-4 py-3 text-slate-700">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (b.type === "steps") {
          return (
            <div key={idx} className="not-prose my-7 space-y-3">
              {b.items.map((st, sIdx) => (
                <div
                  key={st.name}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500 font-display text-sm font-black text-white">
                    {sIdx + 1}
                  </span>
                  <div>
                    <h4 className="font-display text-base font-bold text-slate-900">{st.name}</h4>
                    <p className="mt-1 text-sm text-slate-700">{st.text}</p>
                  </div>
                </div>
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
