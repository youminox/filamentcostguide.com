import Link from "next/link";
import { SITE_URL } from "@/lib/client-constants";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export interface CrumbItem {
  name: string;
  href: string;
}

export default function Breadcrumbs({ items }: { items: CrumbItem[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...items.map((it, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: it.name,
        item: `${SITE_URL}${it.href.startsWith("/") ? it.href : `/${it.href}`}`,
      })),
    ],
  };

  return (
    <>
      <JsonLd data={ld} />
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-orange-600 transition">
              Home
            </Link>
          </li>
          {items.map((it, idx) => (
            <li key={it.href} className="flex items-center gap-1.5">
              <span aria-hidden>/</span>
              {idx === items.length - 1 ? (
                <span className="text-slate-800 font-semibold line-clamp-1">{it.name}</span>
              ) : (
                <Link href={it.href} className="hover:text-orange-600 transition">
                  {it.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
