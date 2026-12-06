import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import { absoluteUrl, getAllArticles, getArticle, SITE_URL } from "@/lib/content";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({
    category: a.cluster,
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getArticle(category, slug);
  if (!article) return {};
  const canonical = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  return {
    title: article.metaTitle || article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.metaTitle || article.title,
      description: article.metaDescription,
      images: [
        {
          url: absoluteUrl(article.image),
          width: 960,
          height: 540,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const article = getArticle(category, slug);
  if (!article) notFound();
  return <ArticleLayout article={article} />;
}
